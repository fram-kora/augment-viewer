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
        borderRadius: 8,
        padding: 8,
        minWidth: 220,
        maxWidth: 280,
        maxHeight: 260,
        overflowY: "auto",
        boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
        fontSize: 12,
      }}
      onClick={(e) => e.stopPropagation()} // 親へのクリックバブリング防止
    >
      {/* ヘッダー */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <img
          src={selected.icon}
          style={{
            width: 28,
            height: 28,
            borderRadius: 4,
            marginRight: 6,
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity: 0.7 }}>選択中</div>
          <div style={{ fontWeight: "bold" }}>{selected.name}</div>
        </div>
        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "transparent",
            color: "#9ca3af",
            fontSize: 25,
            cursor: "pointer",
            padding: 0,
            marginRight: "10px",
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
            <div key={group.key} style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: 11,
                  marginBottom: 4,
                  opacity: 0.8,
                }}
              >
                {group.key} チェーン
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 4,
                }}
              >
                {group.list.map((a) => (
                  <img
                    key={a.id}
                    src={a.icon}
                    title={a.name}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 4,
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