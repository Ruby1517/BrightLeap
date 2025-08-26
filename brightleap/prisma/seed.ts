import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Seed users
  const parent = await prisma.user.upsert({
    where: { email: 'parent@example.com' },
    update: {},
    create: {
      email: 'parent@example.com',
      name: 'Jane Parent',
      role: 'PARENT',
      passwordHash: '$2b$10$examplehash', // bcrypt hash placeholder
    },
  });

  const child = await prisma.childProfile.create({
    data: {
      parentId: parent.id,
      displayName: 'Tommy',
      age: 8,
      grade: 3,
      learningStyle: 'MIXED',
      strengths: ['math', 'logic'],
    },
  });

  // Seed skills
  const mathSkill = await prisma.skill.upsert({
    where: { key: 'MATH.ARITH.ADD_1D' },
    update: {},
    create: {
      key: 'MATH.ARITH.ADD_1D',
      domain: 'MATH',
      name: 'One-Digit Addition',
      description: 'Add numbers within 20',
    },
  });

  // Seed problems
  await prisma.problem.createMany({
    data: [
      {
        skillId: mathSkill.id,
        difficulty: 2,
        stem: JSON.stringify({ text: '7 + 5 = ?' }),
        answer: JSON.stringify({ type: 'number', value: 12 }),
        hints: JSON.stringify(['Count on from 7', '7+3=10, then add 2 more']),
      },
      {
        skillId: mathSkill.id,
        difficulty: 4,
        stem: JSON.stringify({ text: '9 + 8 = ?' }),
        answer: JSON.stringify({ type: 'number', value: 17 }),
        hints: JSON.stringify(['Make a 10 from 9', '9+1=10, then add 7']),
      },
    ],
  });

  console.log('Seeding finished.');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
