// src/db/prismaClient.ts
import "dotenv/config"; // load .env
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // ✅ no datasources needed
export default prisma;
