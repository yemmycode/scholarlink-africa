import { Paystack } from 'paystack';

const paystack = new Paystack(process.env.PAYSTACK_SECRET_KEY!);

export interface PaymentData {
  email: string;
  amount: number; // in kobo
  currency?: string;
  reference?: string;
  callback_url?: string;
  metadata?: Record<string, any>;
}

export async function initializePayment(data: PaymentData) {
  try {
    const response = await paystack.transaction.initialize({
      email: data.email,
      amount: data.amount,
      currency: data.currency || 'NGN',
      reference: data.reference,
      callback_url: data.callback_url,
      metadata: data.metadata,
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Paystack initialization error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function verifyPayment(reference: string) {
  try {
    const response = await paystack.transaction.verify(reference);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Paystack verification error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export function verifyWebhookSignature(payload: string, signature: string): boolean {
  const crypto = require('crypto');
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
    .update(payload)
    .digest('hex');
  return hash === signature;
}