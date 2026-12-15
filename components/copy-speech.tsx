"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function CopySpeech({ text }: { text: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Đã sao chép lời phát biểu.");
    } catch {
      setMessage("Hãy chọn phần lời mẫu bên dưới, rồi dùng lệnh Sao chép của thiết bị.");
    }
  }
  return <div className="copy-control"><button type="button" className="button" onClick={copy}><Copy size={17} />Sao chép lời mẫu</button>
    <span role="status">{message}</span></div>;
}
