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
              textAlign: "center",
              width: 60,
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

            {/* アイコン名 */}
            <div
              style={{
                fontSize: 10,
                color: "#ffffffff",
                lineHeight: "1.1",
              }}
            >
              {a.name}
            </div>
          </div>
        );
      })}

      {/* 🔽 選択中ならポップアップ（画面中央固定）を出す */}
      {selected && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 9999,
          }}
        >
          <ChainResult
            selected={selected}
            augments={augments}
            onClose={onClose}
          />
        </div>
      )}
    </div>
  );
};