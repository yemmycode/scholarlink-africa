import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyWebhookSignature } from '@/lib/payments/paystack';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-paystack-signature');

    if (!signature || !verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(body);

    // Log webhook event
    await prisma.webhookEvent.create({
      data: {
        provider: 'paystack',
        eventType: event.event,
        payload: body,
        signature,
        status: 'pending',
      },
    });

    switch (event.event) {
      case 'charge.success':
        await handleChargeSuccess(event.data);
        break;
      case 'charge.failed':
        await handleChargeFailed(event.data);
        break;
      default:
        console.log(`Unhandled Paystack event: ${event.event}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Paystack webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

async function handleChargeSuccess(data: any) {
  const { reference, amount, customer, metadata } = data;

  try {
    // Find the order
    const order = await prisma.order.findFirst({
      where: { providerRef: reference },
      include: { user: true, product: true },
    });

    if (!order) {
      console.error(`Order not found for reference: ${reference}`);
      return;
    }

    // Update order status
    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: 'paid',
        providerData: JSON.stringify(data),
        updatedAt: new Date(),
      },
    });

    // Create entitlement
    const entitlementEndDate = new Date();
    entitlementEndDate.setFullYear(entitlementEndDate.getFullYear() + 1); // 1 year

    await prisma.entitlement.create({
      data: {
        userId: order.userId,
        productId: order.productId,
        startsAt: new Date(),
        endsAt: entitlementEndDate,
        status: 'active',
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        actorId: order.userId,
        action: 'purchase',
        resource: 'product',
        resourceId: order.productId,
        metadata: JSON.stringify({ amount, currency: order.currency, provider: 'paystack' }),
      },
    });

    console.log(`Successfully processed payment for order ${order.id}`);
  } catch (error) {
    console.error('Error processing charge success:', error);
  }
}

async function handleChargeFailed(data: any) {
  const { reference } = data;

  try {
    await prisma.order.updateMany({
      where: { providerRef: reference },
      data: {
        status: 'failed',
        providerData: JSON.stringify(data),
        updatedAt: new Date(),
      },
    });

    console.log(`Marked order as failed for reference: ${reference}`);
  } catch (error) {
    console.error('Error processing charge failure:', error);
  }
}