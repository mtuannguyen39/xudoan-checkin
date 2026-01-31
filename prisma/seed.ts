import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient({} as any);

async function main() {
  const branches = [
    { name: "Chiên con", code: "CHC" },
    { name: "Ấu Nhi", code: "AN" },
    { name: "Thiếu Nhi", code: "TN" },
    { name: "Nghĩa Sĩ", code: "NS" },
    { name: "Dự Trưởng", code: "DT" },
    { name: "Huynh Trưởng", code: "HT" },
    { name: "Giáo Lý Viên", code: "GLV" },
  ];

  for (const b of branches) {
    const branch = await prisma.branch.upsert({
      where: { code: b.code },
      update: {},
      create: b,
    });
    for (let i = 1; i <= 10; i++) {
      await prisma.class.upsert({
        where: {
          branchId_classNumber: {
            branchId: branch.id,
            classNumber: i,
          },
        },
        update: {},
        create: {
          branchId: branch.id,
          classNumber: i,
        },
      });
    }
  }
}

main()
  .then(() => console.log("Seed done"))
  .finally(() => prisma.$disconnect());
