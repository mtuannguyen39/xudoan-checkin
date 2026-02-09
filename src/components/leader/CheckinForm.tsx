"use client";

import { useState } from "react";

export default function CheckinForm({ child }: any) {
  const [mas, setMas] = useState(true);
  const [reading, setReading] = useState(false);
  const [speech, setSpeech] = useState(false);
  const [scarifice, setScarifice] = useState(false);
  const [behavior, setBehavior] = useState(false);

  async function submit() {
    await fetch("/api/checkin", {
      method: "POST",
      body: JSON.stringify({
        childId: child.id,
        mas,
        reading,
        speech,
        scarifice,
        behavior,
      }),
    });
    alert("Check-in thành công!");
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{child.fullName}</h2>

      <label>
        <input
          type="checkbox"
          checked={mas}
          onChange={(e) => setMas(e.target.checked)}
        />
        Tham dự Thánh lễ
      </label>
      <label>
        <input
          type="checkbox"
          checked={reading}
          onChange={(e) => setReading(e.target.checked)}
        />
        Đọc Kinh Thánh
      </label>
      <label>
        <input
          type="checkbox"
          checked={speech}
          onChange={(e) => setSpeech(e.target.checked)}
        />
        Phát biểu
      </label>
      <label>
        <input
          type="checkbox"
          checked={scarifice}
          onChange={(e) => setScarifice(e.target.checked)}
        />
        Hiến dâng
      </label>
      <label>
        <input
          type="checkbox"
          checked={behavior}
          onChange={(e) => setBehavior(e.target.checked)}
        />
        Tác phong & Kỷ luật
      </label>
      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Xác nhận
      </button>
    </div>
  );
}
