import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 12);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@demo.com',
      password: hashedPassword,
      roles: JSON.stringify(['ADMIN']),
      country: 'Nigeria',
      referralCode: 'ADMIN001',
      marketingConsent: true,
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: 'student@demo.com' },
    update: {},
    create: {
      name: 'John Student',
      email: 'student@demo.com',
      password: hashedPassword,
      roles: JSON.stringify(['STUDENT']),
      country: 'Nigeria',
      referralCode: 'STUD001',
      marketingConsent: true,
    },
  });

  const mentorUser = await prisma.user.upsert({
    where: { email: 'mentor@demo.com' },
    update: {},
    create: {
      name: 'Dr. Sarah Mentor',
      email: 'mentor@demo.com',
      password: hashedPassword,
      roles: JSON.stringify(['MENTOR']),
      country: 'South Africa',
      referralCode: 'MENT001',
      marketingConsent: true,
    },
  });

  // Create profiles
  await prisma.profile.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      userId: studentUser.id,
      educationLevel: 'Undergraduate',
      gpa: 3.8,
      languages: JSON.stringify(['English', 'Yoruba']),
      interests: JSON.stringify(['Computer Science', 'AI', 'Robotics']),
    },
  });

  await prisma.profile.upsert({
    where: { userId: mentorUser.id },
    update: {},
    create: {
      userId: mentorUser.id,
      educationLevel: 'PhD',
      languages: JSON.stringify(['English', 'Afrikaans']),
    },
  });

  // Create mentor profile
  await prisma.mentor.upsert({
    where: { userId: mentorUser.id },
    update: {},
    create: {
      userId: mentorUser.id,
      bio: 'PhD in Computer Science from MIT. Helping students navigate international admissions for 10+ years.',
      expertise: JSON.stringify(['Computer Science', 'Engineering', 'Graduate Applications', 'Research']),
      hourlyRate: 5000, // ₦50 per hour
      rating: 4.9,
      availability: JSON.stringify({
        monday: ['09:00', '17:00'],
        tuesday: ['09:00', '17:00'],
        wednesday: ['09:00', '17:00'],
        thursday: ['09:00', '17:00'],
        friday: ['09:00', '15:00'],
      }),
    },
  });

  // Create products
  const premiumPass = await prisma.product.upsert({
    where: { id: 'premium-pass' },
    update: {},
    create: {
      id: 'premium-pass',
      name: 'Premium Pass',
      description: 'Lifetime access to all premium features',
      price: 1000000, // ₦10,000 in kobo
      currency: 'NGN',
      interval: 'one_time',
      features: JSON.stringify([
        'Unlimited scholarship searches',
        'All psychometric assessments',
        'Priority mentorship booking',
        'Premium templates library',
        'Priority support',
        'Exclusive webinars',
      ]),
    },
  });

  await prisma.product.upsert({
    where: { id: 'sop-review' },
    update: {},
    create: {
      id: 'sop-review',
      name: 'SOP Review Service',
      description: 'Professional statement of purpose review and editing',
      price: 700000, // ₦7,000 in kobo
      currency: 'NGN',
      interval: 'one_time',
      features: JSON.stringify([
        'Expert review by successful alumni',
        'Detailed feedback and suggestions',
        'Grammar and style editing',
        '2 rounds of revisions',
        '7-day turnaround',
      ]),
    },
  });

  await prisma.product.upsert({
    where: { id: 'cv-polish' },
    update: {},
    create: {
      id: 'cv-polish',
      name: 'CV Polish Service',
      description: 'Professional CV/Resume optimization service',
      price: 500000, // ₦5,000 in kobo
      currency: 'NGN',
      interval: 'one_time',
      features: JSON.stringify([
        'ATS-optimized formatting',
        'Content optimization',
        'Industry-specific keywords',
        'Professional templates',
        '5-day turnaround',
      ]),
    },
  });

  // Create sample scholarships
  const scholarships = [
    {
      title: 'Oxford Rhodes Scholarship',
      slug: 'oxford-rhodes-scholarship',
      summary: 'The world\'s oldest international scholarship programme',
      description: 'The Rhodes Scholarship is the oldest international scholarship programme, enabling outstanding young people from around the world to study at the University of Oxford.',
      level: 'Masters',
      field: JSON.stringify(['Any Field']),
      fundingType: 'Full',
      amount: '£50,000',
      currency: 'GBP',
      deadline: new Date('2024-10-15'),
      country: JSON.stringify(['United Kingdom']),
      eligibility: 'Outstanding academic achievement, leadership potential, and commitment to service',
      officialUrl: 'https://www.rhodeshouse.ox.ac.uk/',
      tags: JSON.stringify(['Prestigious', 'Full Funding', 'Any Field']),
      isPublished: true,
    },
    {
      title: 'Chevening Scholarship',
      slug: 'chevening-scholarship',
      summary: 'UK government\'s global scholarship programme',
      description: 'Chevening Scholarships are the UK government\'s global scholarship programme, funded by the Foreign and Commonwealth Office and partner organisations.',
      level: 'Masters',
      field: JSON.stringify(['Any Field']),
      fundingType: 'Full',
      amount: '£45,000',
      currency: 'GBP',
      deadline: new Date('2024-11-02'),
      country: JSON.stringify(['United Kingdom']),
      eligibility: 'Leadership potential, strong academic background, and clear career plan',
      officialUrl: 'https://www.chevening.org/',
      tags: JSON.stringify(['Government', 'Leadership', 'Full Funding']),
      isPublished: true,
    },
    {
      title: 'Mastercard Foundation Scholars Program',
      slug: 'mastercard-foundation-scholars',
      summary: 'Comprehensive scholarship for African students',
      description: 'The Mastercard Foundation Scholars Program develops transformative leaders who are committed to advancing progress in Africa.',
      level: 'Undergraduate',
      field: JSON.stringify(['STEM', 'Business', 'Agriculture', 'Public Health']),
      fundingType: 'Full',
      amount: '$60,000',
      currency: 'USD',
      deadline: new Date('2024-12-15'),
      country: JSON.stringify(['USA', 'Canada']),
      eligibility: 'African citizenship, academic excellence, financial need, leadership potential',
      officialUrl: 'https://mastercardfdn.org/',
      tags: JSON.stringify(['African Students', 'Full Funding', 'Leadership']),
      isPublished: true,
    },
  ];

  for (const scholarship of scholarships) {
    await prisma.scholarship.upsert({
      where: { slug: scholarship.slug },
      update: {},
      create: {
        ...scholarship,
        createdById: adminUser.id,
      },
    });
  }

  // Create assessments
  const assessments = [
    {
      key: 'aptitude',
      name: 'Cognitive Aptitude Test',
      description: 'Measures logical reasoning, numerical ability, and verbal comprehension',
      timeLimit: 45,
      config: JSON.stringify({
        scales: ['logical', 'numerical', 'verbal'],
        passingScore: 70,
      }),
    },
    {
      key: 'big5',
      name: 'Big Five Personality Assessment',
      description: 'Comprehensive personality assessment based on the Five-Factor Model',
      timeLimit: 30,
      config: JSON.stringify({
        scales: ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'],
      }),
    },
    {
      key: 'riasec',
      name: 'Career Interest Assessment (RIASEC)',
      description: 'Discover careers that match your interests and personality',
      timeLimit: 25,
      config: JSON.stringify({
        scales: ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'],
      }),
    },
  ];

  for (const assessment of assessments) {
    await prisma.assessment.upsert({
      where: { key: assessment.key },
      update: {},
      create: assessment,
    });
  }

  // Create referrals
  await prisma.referral.upsert({
    where: { code: 'STUD001' },
    update: {},
    create: {
      code: 'STUD001',
      ownerUserId: studentUser.id,
      commissionPercent: 10.0,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });