import { prisma } from "../../../lib/prisma";

export async function GET() {
  return prisma.leaderboard.findMany({
    orderBy: { totalPoints: "desc" },
  });
}
