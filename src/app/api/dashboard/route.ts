import { verifyLeader } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  await verifyLeader();

  const data = await prisma.$queryRaw<any[]>`
    select
      data,
      count(*)::int as count
    from "Checkin"
    group by date
    order by date asc`;

  return Response.json(data);
}
