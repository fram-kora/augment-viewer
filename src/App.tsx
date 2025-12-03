import { useState } from "react";
import { AUGMENTS, type Augment } from "./data/augments";
import { AugmentGrid } from "./components/AugmentGrid";

export default function App() {
  const [selected, setSelected] = useState<Augment | null>(null);

  return (
    <div style={{ padding: 20 }}>
      <h2>ラララランダムミッド Augment Chain Viewer</h2>

      <AugmentGrid
        augments={AUGMENTS}
        selected={selected}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}