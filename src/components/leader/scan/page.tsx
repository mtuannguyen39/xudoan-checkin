"use client";

import ScanCamera from "../ScanCamera";

export default function Page() {
  function handleScan(text: string) {
    const id = text.split("/").pop();
    location.href = "/leader/checkin/${id}";
  }

  return <ScanCamera onScan={handleScan} />;
}
