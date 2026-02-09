"use client";

export default function Leaderboard({ data }: any) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Bảng xếp hạng</h2>

      {data.map((c: any, i: number) => (
        <div key={c.id} className="flex justify-between py-1 border-b">
          <span>
            {i + 1}. {c.fullName}
          </span>
          <b>{c.totalPoints}</b>
        </div>
      ))}
    </div>
  );
}
