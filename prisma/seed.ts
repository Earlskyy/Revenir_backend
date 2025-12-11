// prisma/seed.ts
import prisma from "../src/db/prismaClient";
import bcrypt from "bcrypt";

async function main() {
  console.log("Seeding database...");

  // 1️⃣ Create Admin
  // ADMIN USER IS CREATED IN THE STUDENT TABLE WITH role: "admin"
  const adminPassword = await bcrypt.hash("Admin123!", 10);
  const admin = await prisma.student.upsert({
    where: { schoolId: "ADMIN001" },
    update: {},
    create: {
      schoolId: "ADMIN001",
      email: "admin@school.edu",
      password: adminPassword,
      role: "admin", // <-- CRUCIAL: Grants admin role
    },
  });
  console.log("Admin (Student) created:", admin.schoolId);

  // 2️⃣ Create 5 Students
  const studentsData = [
    { schoolId: "STU001", email: "student1@school.edu", password: "Password1" },
    { schoolId: "STU002", email: "student2@school.edu", password: "Password2" },
    { schoolId: "STU003", email: "student3@school.edu", password: "Password3" },
    { schoolId: "STU004", email: "student4@school.edu", password: "Password4" },
    { schoolId: "STU005", email: "student5@school.edu", password: "Password5" },
  ];

  const students = [];
  for (const s of studentsData) {
    const hashed = await bcrypt.hash(s.password, 10);
    const student = await prisma.student.upsert({
      where: { schoolId: s.schoolId },
      update: {},
      create: {
        schoolId: s.schoolId,
        email: s.email,
        password: hashed,
        role: "student",
      },
    });
    students.push(student);
    console.log("Student created:", student.schoolId);
  }

  // 3️⃣ Create 5 Reports (lost/found)
  const reportsData = [
    {
      title: "Lost iPhone X",
      category: "Electronics",
      brandModel: "Apple iPhone X",
      uniqueIdentifiers: "Black case, scratch on back",
      dateFound: new Date("2025-12-01"),
      timeFound: "10:30",
      locationFound: "Library",
      description: "Left on the table",
      isFoundPost: false,
      postedById: students[0].id,
    },
    {
      title: "Found Wallet",
      category: "Accessories",
      brandModel: "Leather Wallet",
      uniqueIdentifiers: "Brown leather, initials J.D.",
      dateFound: new Date("2025-12-02"),
      timeFound: "09:15",
      locationFound: "Cafeteria",
      description: "Found on the floor",
      isFoundPost: true,
      postedById: students[1].id,
    },
    {
      title: "Lost Keys",
      category: "Personal Items",
      brandModel: "House keys",
      uniqueIdentifiers: "Red keychain",
      dateFound: new Date("2025-12-01"),
      timeFound: "14:00",
      locationFound: "Gym",
      description: "Dropped while exercising",
      isFoundPost: false,
      postedById: students[2].id,
    },
    {
      title: "Found Backpack",
      category: "Bags",
      brandModel: "Nike Backpack",
      uniqueIdentifiers: "Blue with stickers",
      dateFound: new Date("2025-12-03"),
      timeFound: "08:45",
      locationFound: "Classroom B101",
      description: "Left behind by someone",
      isFoundPost: true,
      postedById: students[3].id,
    },
    {
      title: "Lost Calculator",
      category: "Electronics",
      brandModel: "Casio FX-991ES",
      uniqueIdentifiers: "Scratch on top right corner",
      dateFound: new Date("2025-12-04"),
      timeFound: "12:00",
      locationFound: "Lab 202",
      description: "During math class",
      isFoundPost: false,
      postedById: students[4].id,
    },
  ];

  for (const r of reportsData) {
    await prisma.report.create({
      data: r,
    });
    console.log("Report created:", r.title);
  }

  console.log("Seeding complete ✅");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });