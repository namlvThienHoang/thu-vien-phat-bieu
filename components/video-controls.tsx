"use client";

import { Play, RotateCcw, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Player = { destroy(): void };
type YouTube = {
  Player: new (frame: HTMLIFrameElement, options: {
    events: {
      onReady(): void;
      onError(event: { data: number }): void;
      onStateChange(event: { data: number }): void;
    };
  }) => Player;
};
declare global {
  interface Window {
    YT?: YouTube;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const timeoutMs = 15000;
let pending: Promise<YouTube> | undefined;

// Chia sẻ một lần tải API giữa các thẻ. Cho phép tải lại nếu script bị chặn.
function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (pending) return pending;
  pending = new Promise<YouTube>((resolve, reject) => {
    const script = document.createElement("script");
    const timer = window.setTimeout(fail, timeoutMs);
    function fail() {
      clearTimeout(timer);
      script.remove();
      delete window.onYouTubeIframeAPIReady;
      pending = undefined;
      reject(new Error("Không tải được trình phát"));
    }
    window.onYouTubeIframeAPIReady = () => {
      if (!window.YT?.Player) return fail();
      clearTimeout(timer);
      delete window.onYouTubeIframeAPIReady;
      resolve(window.YT);
    };
    script.onerror = fail;
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
  return pending;
}

type Props = { youtubeId: string; title: string; children: ReactNode };

export function VideoControls({ youtubeId, title, children }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const container = host.current;
    if (!active || !container) return;
    let disposed = false;
    let player: Player | undefined;
    let timer: number;
    function fail(reason: string) {
      if (disposed) return;
      setMessage(reason);
      setActive(false);
    }
    function offline() {
      fail("Mất kết nối mạng. Hãy kiểm tra kết nối rồi thử lại.");
    }
    function watchLoad() {
      clearTimeout(timer);
      timer = window.setTimeout(() => fail("Video mất quá lâu để tải."), timeoutMs);
    }
    window.addEventListener("offline", offline);
    loadYouTube().then(api => {
      if (disposed) return;
      const frame = document.createElement("iframe");
      frame.title = title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      const params = new URLSearchParams({
        enablejsapi: "1", autoplay: "1", playsinline: "1", origin: window.location.origin,
      });
      frame.src = `https://www.youtube.com/embed/${youtubeId}?${params}`;
      container.append(frame);
      watchLoad();
      player = new api.Player(frame, {
        events: {
          onReady: () => {
            if (disposed) return;
            clearTimeout(timer);
            setReady(true);
          },
          onStateChange: ({ data }) => {
            if (disposed) return;
            if (data === 3) watchLoad(); // Đang tải thêm dữ liệu.
            else clearTimeout(timer);
          },
          onError: ({ data }) => fail(data === 101 || data === 150
            ? "Video này chỉ cho phép xem trên YouTube."
            : "Không thể phát video tại đây."),
        },
      });
    }).catch(() => fail("Không tải được trình phát. Hãy kiểm tra kết nối mạng."));
    return () => {
      disposed = true;
      clearTimeout(timer);
      window.removeEventListener("offline", offline);
      player?.destroy();
      container.replaceChildren();
    };
  }, [active, title, youtubeId]);

  function play() {
    setMessage("");
    setReady(false);
    setActive(true);
  }

  return <>
    <div className="video-stage">
      {active ? <>
        {!ready && <span role="status">Đang tải video…</span>}
        <div ref={host} className="video-host" />
      </> : children}
      {!active && !message && <button type="button" className="button video-play" aria-label={`Phát ${title}`} onClick={play}>
        <Play size={18} fill="currentColor" aria-hidden /> Phát
      </button>}
    </div>
    {message && <div className="video-error">
      <p role="alert">{message}</p>
      <button type="button" className="button" onClick={play}><RotateCcw size={16} aria-hidden />Thử lại</button>
      <a className="text-link" href={`https://www.youtube.com/watch?v=${youtubeId}`} target="_blank" rel="noopener noreferrer">
        Mở trên YouTube <ExternalLink size={16} aria-hidden />
      </a>
    </div>}
  </>;
}
