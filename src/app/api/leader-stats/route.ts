import { verifyLeader } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  await verifyLeader();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const children = await prisma.child.count();
  const todayCheckin = await prisma.checkin.count({
    where: { date: today },
  });

  return Response.json({
    children,
    today: todayCheckin,
  });
}
