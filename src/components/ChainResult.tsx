import type { Augment } from "../data/augments";

type Props = {
  selected: Augment;
  augments: Augment[];
  onClose: () => void;
};

export const ChainResult = ({ selected, augments, onClose }: Props) => {
  const keys = selected.chainKeys;

  const groups = keys
    .map((key) => {
      const list = augments.filter(
        (a) => a.id !== selected.id && a.chainKeys.includes(key)
      );
      return { key, list };
    })
    .filter((g) => g.list.length > 0);

  const hasChains = groups.length > 0;

  return (
    <div
      style={{
        background: "#0f172a",
        color: "#e5e7eb",
        borderRadius: 12,
        padding: 18,
        minWidth: 300,
        maxWidth: "min(400px, 90vw)",
        maxHeight: 360,
        overflowY: "auto",

        /* ✨ 枠線（LoL風ゴールド） */
        border: "2px solid #d4af37",
        boxShadow: "0 8px 25px rgba(0,0,0,0.55)",

        fontSize: 15,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* ヘッダー */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <img
          src={selected.icon}
          style={{
            width: 44,
            height: 44,
            borderRadius: 8,
            marginRight: 10,
            border: "2px solid #d4af37",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, opacity: 0.7 }}>選択中</div>
          <div style={{ fontWeight: "bold", fontSize: 16 }}>
            {selected.name}
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "transparent",
            color: "#aaa",
            fontSize: 30,
            cursor: "pointer",
            padding: 0,
            marginRight: "4px",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      {!hasChains ? (
        <div style={{ fontSize: 14 }}>チェーン対象はありません。</div>
      ) : (
        <>
          {groups.map((group) => (
            <div key={group.key} style={{ marginBottom: 14 }}>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: 14,
                  marginBottom: 8,
                  opacity: 0.9,
                  color: "#fcd34d",
                }}
              >
                {group.key}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {group.list.map((a) => (
                  <img
                    key={a.id}
                    src={a.icon}
                    title={a.name}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      border: "2px solid #4b5563",
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};