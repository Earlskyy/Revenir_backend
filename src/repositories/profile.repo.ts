import prisma from "../db/prismaClient";

export const getStudentById = async (id: string) => {
  return prisma.student.findUnique({
    where: { id },
  });
};

export const updateEmail = async (id: string, email: string) => {
  return prisma.student.update({
    where: { id },
    data: { email },
  });
};

export const updatePassword = async (id: string, hashedPassword: string) => {
  return prisma.student.update({
    where: { id },
    data: { password: hashedPassword },
  });
};

// ✅ Add this for avatar
export const updateAvatar = async (id: string, avatarUrl: string) => {
  return prisma.student.update({
    where: { id },
    data: { avatarUrl },
  });
};
