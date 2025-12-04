import { useState } from "react";
import { AUGMENTS, type Augment } from "./data/augments";
import { AugmentGrid } from "./components/AugmentGrid";

export default function App() {
  const [selected, setSelected] = useState<Augment | null>(null);

  // 600px 以下をスマホ判定
  const isMobile =
    typeof window !== "undefined" && window.innerWidth <= 600;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #1e293b 0%, #0f172a 40%, #0a0f1e 100%)",
        color: "#cbd5f5ff",
        padding: isMobile ? "12px 12px" : "16px 24px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: isMobile ? "100%" : 1800,
          margin: "0 auto",
        }}
      >
        <h2 style={{ marginBottom: 12, textAlign: isMobile ? "center" : "left" }}>
          ラララランダムミッド Augment Chain
        </h2>

        <AugmentGrid
          augments={AUGMENTS}
          selected={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      </div>
    </div>
  );
}