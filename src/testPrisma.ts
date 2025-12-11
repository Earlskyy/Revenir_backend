import prisma from "./db/prismaClient";

async function test() {
  const students = await prisma.student.findMany();
  console.log(students);
}

test().finally(() => prisma.$disconnect());
