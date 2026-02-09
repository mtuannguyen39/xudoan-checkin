"use client";

import { QrReader } from "react-qr-reader";

export default function ScanCamera({ onScan }: any) {
  return (
    <QrReader
      constraints={{ facingMode: "evironment" }}
      onResult={(result) => {
        if (result) onScan(result.getText());
      }}
    />
  );
}
