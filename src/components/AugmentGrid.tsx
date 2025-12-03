import type { Augment } from "../data/augments";
import { ChainResult } from "./ChainResult";

type Props = {
  augments: Augment[];
  selected: Augment | null;
  onSelect: (aug: Augment) => void;
  onClose: () => void;
};

export const AugmentGrid = ({
  augments,
  selected,
  onSelect,
  onClose,
}: Props) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 60px)",
        gap: "10px",
      }}
    >
     {augments.map((a) => {
        const isSelected = selected && selected.id === a.id;

        return (
            <div
            key={a.id}
            style={{
                position: "relative",
                textAlign: "center",        // ← ラベルを中央揃え
                width: 60,                  // ← レイアウトを整える
            }}
            >
            <div style={{ marginBottom: 4 }}>
                <img
                src={a.icon}
                title={a.name}
                onClick={() => {
                    if (isSelected) {
                    onClose();
                    } else {
                    onSelect(a);
                    }
                }}
                style={{
                    width: 60,
                    height: 60,
                    cursor: "pointer",
                    borderRadius: 6,
                    border: isSelected
                    ? "2px solid #f59e0b"
                    : "2px solid transparent",
                }}
                />
            </div>

            {/* 🔽 ラベル（アイコン名）を追加 */}
            <div
                style={{
                fontSize: 10,
                color: "#000000ff",
                lineHeight: "1.1",
                }}
            >
                {a.name}
            </div>

            {/* 🔽 選択されていたらポップアップ表示 */}
            {isSelected && (
                <div
                style={{
                    position: "absolute",
                    top: 80, // 画像 + テキストの下に出す
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                }}
                >
                <ChainResult
                    selected={a}
                    augments={augments}
                    onClose={onClose}
                />
                </div>
            )}
            </div>
        );
     })}
    </div>
  );
};