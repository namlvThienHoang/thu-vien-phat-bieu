"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function CopySpeech({ text }: { text: string }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function copy() {
    setPending(true);
    setMessage("");
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Đã sao chép lời phát biểu.");
    } catch {
      setMessage("Hãy chọn phần lời mẫu bên dưới, rồi dùng lệnh Sao chép của thiết bị.");
    } finally {
      setPending(false);
    }
  }
  return <div className="copy-control">
    <button type="button" className="button" onClick={copy} disabled={pending} aria-controls="speech-text">
      <Copy size={17} aria-hidden />Sao chép lời mẫu
    </button>
    <span role="status">{message}</span>
  </div>;
}
