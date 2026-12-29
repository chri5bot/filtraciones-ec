import { useState } from "react";
import { Share2, Check, Link2 } from "lucide-react";
export default function Share() {
  const [state, set] = useState("");
  return (
    <div>
      <button
        className="btn"
        onClick={async () => {
          const url = location.href.split(/[?#]/)[0];
          try {
            if (navigator.share) {
              await navigator.share({ title: document.title, url });
              window.gtag?.("event", "share", { method: "native" });
              return;
            }
            await navigator.clipboard.writeText(url);
            window.gtag?.("event", "share", { method: "clipboard" });
            set("ok");
            setTimeout(() => set(""), 2600);
          } catch (e) {
            if (e.name !== "AbortError") set(url);
          }
        }}
      >
        {state === "ok" ? <Check size={16} /> : <Share2 size={16} />}
        <span aria-live="polite">
          {state === "ok" ? "Enlace copiado" : "Compartir"}
        </span>
      </button>
      {state && state !== "ok" && (
        <input
          onFocus={(e) => e.target.select()}
          aria-label="Enlace"
          readOnly
          value={state}
        />
      )}
    </div>
  );
}
