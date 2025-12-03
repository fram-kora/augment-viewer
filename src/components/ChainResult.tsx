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
        background: "#111827",
        color: "#e5e7eb",
        borderRadius: 10,
        padding: 14,
        minWidth: 260, 
        maxWidth: "min(340px, 90vw)",
        maxHeight: 300,
        overflowY: "auto",
        boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
        fontSize: 13,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* ヘッダー */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <img
          src={selected.icon}
          style={{
            width: 36,
            height: 36,
            borderRadius: 6,
            marginRight: 8,
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>選択中</div>
          <div style={{ fontWeight: "bold", fontSize: 14 }}>
            {selected.name}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "transparent",
            color: "#9ca3af",
            fontSize: 26,
            cursor: "pointer",
            padding: 0,
            marginRight: "4px",
          }}
        >
          ×
        </button>
      </div>

      {!hasChains ? (
        <div>チェーン対象はありません。</div>
      ) : (
        <>
          {groups.map((group) => (
            <div key={group.key} style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: 12,
                  marginBottom: 6,
                  opacity: 0.85,
                }}
              >
                {group.key}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                {group.list.map((a) => (
                  <img
                    key={a.id}
                    src={a.icon}
                    title={a.name}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 6,
                      border: "1px solid #4b5563",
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