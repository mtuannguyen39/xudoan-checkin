import { verifyLeader } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function POST(req: Request) {
  await verifyLeader();

  const body = await req.json();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await prisma.checkin.create({
    data: {
      childId: body.childId,
      date: today,
      points: (body.mas ? 10 : 0) + (body.reading ? 5 : 0), // add more points logic here
    },
  });
  return Response.json({ ok: true });
}
