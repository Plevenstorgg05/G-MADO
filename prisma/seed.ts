import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL ?? "postgresql://user:password@localhost:5432/gmado_transport",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Create demo admin user
  await prisma.adminUser.upsert({
    where: { email: "admin@gmado-transport.com" },
    update: {},
    create: {
      email: "admin@gmado-transport.com",
      password: "$2b$10$example_hashed_password", // bcrypt hash of 'admin123'
      name: "G-MaDO Admin",
      role: "ADMIN",
    },
  });

  // Create a sample booking
  await prisma.booking.create({
    data: {
      fullName: "Elena Petrova",
      phone: "+44 700 111 222",
      email: "elena@example.com",
      pickupAddress: "15 High Street, London, SW1A 1AA",
      destinationAddress: "ул. Витоша 22, София 1000",
      itemCategory: "LUGGAGE",
      itemDescription: "3 suitcases and 2 boxes of personal items",
      numberOfItems: 5,
      weight: 45,
      preferredDate: new Date("2025-06-15"),
      additionalNotes: "Please handle with care — fragile items in boxes",
      status: "CONFIRMED",
    },
  });

  console.log("✓ Seed complete");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
