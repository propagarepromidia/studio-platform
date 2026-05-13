import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminHash = await bcrypt.hash("Propagare@2025", 12);
  const clientHash = await bcrypt.hash("cliente123", 12);

  await prisma.user.upsert({
    where: { email: "admin@propagarepromidia.com.br" },
    update: { passwordHash: adminHash, role: "ADMIN" },
    create: {
      email: "admin@propagarepromidia.com.br",
      name: "Admin Propagare",
      role: "ADMIN",
      passwordHash: adminHash,
      supabaseId: "admin_local_001",
    },
  });

  await prisma.user.upsert({
    where: { email: "demo@cliente.com" },
    update: { passwordHash: clientHash },
    create: {
      email: "demo@cliente.com",
      name: "Cliente Demo",
      role: "CLIENT",
      passwordHash: clientHash,
      supabaseId: "client_local_001",
      phone: "(43) 99999-9999",
    },
  });

  console.log("✅ Usuários criados:");
  console.log("   ADMIN  → admin@propagarepromidia.com.br / Propagare@2025");
  console.log("   CLIENT → demo@cliente.com / cliente123");
}

main().catch(console.error).finally(() => prisma.$disconnect());
