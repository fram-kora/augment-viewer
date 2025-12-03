import { useState } from "react";
import { AUGMENTS, type Augment } from "./data/augments";
import { AugmentGrid } from "./components/AugmentGrid";

export default function App() {
  const [selected, setSelected] = useState<Augment | null>(null);

  return (
    <div 
      style={{     
        maxWidth: "900px",
        margin: "0 auto",
        padding: "0 12px",
        color: "#cbd5f5ff",
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 40%, #0a0f1e 100%)",
      }}>
      <h2>ラララランダムミッド Augment Chain 　</h2>

      <AugmentGrid
        augments={AUGMENTS}
        selected={selected}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}