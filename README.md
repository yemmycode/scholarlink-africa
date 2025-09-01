# ScholarLink Africa Platform

A comprehensive platform helping African students discover scholarships, get mentorship, take psychometric assessments, and access premium educational resources.

## Features

### 🎓 Scholarship Discovery
- Advanced search and filtering
- Deadline tracking and reminders
- Application status management
- Personalized recommendations

### 🧠 Psychometric Assessments
- Cognitive Aptitude Test
- Big Five Personality Assessment
- RIASEC Career Interest Assessment
- VARK Learning Style Assessment
- Emotional Intelligence Assessment
- Detailed PDF reports with career guidance

### 👨‍🏫 Mentorship & Services
- Expert mentor matching
- 1-on-1 sessions and consultations
- Professional document review (SOP, CV)
- Visa interview preparation

### 💎 Premium Pass (₦10,000)
- Lifetime access to all features
- Priority support and mentorship
- Exclusive templates and resources
- Advanced planning tools

### 🔗 Ambassador Program
- Referral tracking and rewards
- Commission-based earnings
- Performance analytics

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Paystack + Flutterwave + Stripe
- **Email**: Resend + React Email
- **File Upload**: UploadThing
- **PDF Generation**: @react-pdf/renderer
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd scholarlink-africa
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your environment variables:
- Database connection string
- NextAuth secret and providers
- Payment provider keys (Paystack, Flutterwave, Stripe)
- Email service (Resend)
- File upload (UploadThing)

4. Set up the database:
```bash
pnpm db:push
pnpm db:seed
```

5. Start the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Demo Credentials

### Test Users
- **Admin**: admin@demo.com / password123
- **Student**: student@demo.com / password123  
- **Mentor**: mentor@demo.com / password123

### Test Payment Cards
Use these test cards for payment testing:

**Paystack Test Cards:**
- **Success**: 4084084084084081
- **Decline**: 4000000000000002

**Flutterwave Test Cards:**
- **Success**: 5531886652142950
- **Decline**: 5061460410120223

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── admin/            # Admin dashboard
│   ├── scholarships/     # Scholarship pages
│   ├── assessments/      # Assessment pages
│   └── premium/          # Premium subscription
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Layout components
│   ├── dashboard/       # Dashboard components
│   ├── admin/           # Admin components
│   └── sections/        # Landing page sections
├── lib/                 # Utility functions
│   ├── auth.ts         # Authentication config
│   ├── prisma.ts       # Database client
│   ├── rbac.ts         # Role-based access control
│   ├── payments/       # Payment providers
│   └── utils.ts        # General utilities
├── prisma/             # Database schema and migrations
└── scripts/            # Development and deployment scripts
```

## Key Features Implementation

### Authentication & Authorization
- NextAuth.js with email/password and Google OAuth
- Role-based access control (RBAC)
- User roles: STUDENT, MENTOR, ADMIN, PARTNER

### Payment Integration
- Multi-provider support (Paystack, Flutterwave, Stripe)
- Webhook handling for payment confirmations
- Automatic entitlement management
- Invoice generation

### Database Design
- Comprehensive schema with proper relationships
- Audit logging for important actions
- Soft deletes where appropriate
- Optimized indexes for search and performance

### Security
- Input validation with Zod schemas
- CSRF protection
- Rate limiting on sensitive endpoints
- Secure file upload with type validation

## Deployment

### Vercel (Frontend)
```bash
vercel --prod
```

### Database (Neon/Railway/PlanetScale)
Set up your production database and update the `DATABASE_URL` in your environment variables.

### Environment Variables
Make sure to set all required environment variables in your deployment platform:

```
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
PAYSTACK_SECRET_KEY=
FLUTTERWAVE_SECRET_KEY=
STRIPE_SECRET_KEY=
RESEND_API_KEY=
UPLOADTHING_SECRET=
```

## Testing

Run tests:
```bash
pnpm test
```

Run end-to-end tests:
```bash
pnpm test:e2e
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email hello@scholarlinkffrica.com or join our community forum.