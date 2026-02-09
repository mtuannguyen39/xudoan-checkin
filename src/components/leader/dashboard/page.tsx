"use client";

import { useEffect, useState } from "react";
import DailyChart from "../DailyChart";

export default function DashboardPage() {
  const [chart, setChart] = useState([]);
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setChart);

    fetch("/api/leader-stats")
      .then((res) => res.json())
      .then(setStats);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-col-2 gap-4">
        <Stat title="Tổng Thiếu nhi" value={stats.children} />
        <Stat title="Tổng check-in" value={stats.today} />
      </div>

      <DailyChart data={chart} />
    </div>
  );
}

function Stat({ title, value }: any) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-gray-500">{title}</div>
      <div className="text-2xl font-bold">{value ?? "-"}</div>
    </div>
  );
}
