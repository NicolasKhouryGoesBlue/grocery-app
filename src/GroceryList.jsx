import { useState } from "react";

const FILTERS = ["All", "Still Needed", "Acquired"];

export default function GroceryList() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const addItem = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setItems([...items, { id: Date.now(), name: trimmed, acquired: false }]);
    setInput("");
  };

  const toggleItem = (id) =>
    setItems(items.map((i) => (i.id === id ? { ...i, acquired: !i.acquired } : i)));

  const deleteItem = (id) => setItems(items.filter((i) => i.id !== id));

  const resetAll = () => setItems([]);

  const filtered = items.filter((i) => {
    if (filter === "Still Needed") return !i.acquired;
    if (filter === "Acquired") return i.acquired;
    return true;
  });

  const acquiredCount = items.filter((i) => i.acquired).length;
  const total = items.length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f0e8",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "0 0 80px 0",
      fontFamily: "'Georgia', serif",
    }}>

      {/* Header */}
      <div style={{
        width: "100%",
        background: "#0a1628",
        padding: "28px 24px 20px",
        textAlign: "center",
        boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
      }}>
        <div style={{
          fontSize: "11px",
          letterSpacing: "4px",
          color: "#a89880",
          textTransform: "uppercase",
          marginBottom: "6px",
          fontFamily: "'Georgia', serif",
        }}>Your</div>
        <div style={{
          fontSize: "28px",
          color: "#f5f0e8",
          fontWeight: "normal",
          letterSpacing: "1px",
        }}>Nicolas' Grocery List</div>
        {total > 0 && (
          <div style={{
            marginTop: "10px",
            fontSize: "12px",
            color: "#a89880",
            letterSpacing: "1px",
          }}>
            {acquiredCount} of {total} picked up
          </div>
        )}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div style={{
          width: "100%",
          height: "4px",
          background: "#e0d8cc",
        }}>
          <div style={{
            height: "100%",
            width: `${(acquiredCount / total) * 100}%`,
            background: "#7a9e7e",
            transition: "width 0.4s ease",
          }} />
        </div>
      )}

      {/* Input area */}
      <div style={{
        width: "100%",
        maxWidth: "520px",
        padding: "20px 16px 0",
        boxSizing: "border-box",
      }}>
        <div style={{
          display: "flex",
          gap: "10px",
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addItem()}
            placeholder="Add an item..."
            style={{
              flex: 1,
              padding: "14px 16px",
              fontSize: "16px",
              border: "none",
              borderBottom: "2px solid #c8bfad",
              background: "transparent",
              fontFamily: "'Georgia', serif",
              color: "#2c2c2c",
              outline: "none",
              borderRadius: "0",
            }}
          />
          <button
            onClick={addItem}
            style={{
              background: "#0a1628",
              color: "#f5f0e8",
              border: "none",
              padding: "14px 20px",
              fontSize: "20px",
              cursor: "pointer",
              borderRadius: "2px",
              transition: "background 0.2s",
              minWidth: "52px",
            }}
          >+</button>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{
        width: "100%",
        maxWidth: "520px",
        padding: "20px 16px 0",
        boxSizing: "border-box",
        display: "flex",
        gap: "8px",
      }}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              flex: 1,
              padding: "10px 4px",
              fontSize: "12px",
              letterSpacing: "0.5px",
              border: "1px solid",
              borderColor: filter === f ? "#0a1628" : "#c8bfad",
              background: filter === f ? "#0a1628" : "transparent",
              color: filter === f ? "#f5f0e8" : "#8a7f72",
              cursor: "pointer",
              borderRadius: "2px",
              fontFamily: "'Georgia', serif",
              transition: "all 0.2s",
            }}
          >{f}</button>
        ))}
      </div>

      {/* List */}
      <div style={{
        width: "100%",
        maxWidth: "520px",
        padding: "12px 16px 0",
        boxSizing: "border-box",
      }}>
        {filtered.length === 0 && (
          <div style={{
            textAlign: "center",
            color: "#b0a494",
            fontSize: "15px",
            padding: "48px 0",
            fontStyle: "italic",
          }}>
            {items.length === 0 ? "Nothing on your list yet." : "Nothing to show here."}
          </div>
        )}

        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "16px 0",
              borderBottom: "1px solid #e0d8cc",
              gap: "14px",
              transition: "opacity 0.2s",
              opacity: item.acquired ? 0.5 : 1,
            }}
          >
            {/* Checkbox */}
            <button
              onClick={() => toggleItem(item.id)}
              style={{
                width: "26px",
                height: "26px",
                minWidth: "26px",
                border: "1.5px solid",
                borderColor: item.acquired ? "#7a9e7e" : "#c8bfad",
                background: item.acquired ? "#7a9e7e" : "transparent",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#f5f0e8",
                fontSize: "13px",
                transition: "all 0.2s",
              }}
            >
              {item.acquired ? "✓" : ""}
            </button>

            {/* Item name */}
            <span
              onClick={() => toggleItem(item.id)}
              style={{
                flex: 1,
                fontSize: "17px",
                color: "#2c2c2c",
                textDecoration: item.acquired ? "line-through" : "none",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              {item.name}
            </span>

            {/* Delete */}
            <button
              onClick={() => deleteItem(item.id)}
              style={{
                background: "none",
                border: "none",
                color: "#c8bfad",
                fontSize: "18px",
                cursor: "pointer",
                padding: "4px 8px",
                lineHeight: 1,
                transition: "color 0.2s",
              }}
            >×</button>
          </div>
        ))}
      </div>

      {/* Reset button */}
      {items.length > 0 && (
        <div style={{
          width: "100%",
          maxWidth: "520px",
          padding: "24px 16px 0",
          boxSizing: "border-box",
        }}>
          <button
            onClick={resetAll}
            style={{
              width: "100%",
              padding: "14px",
              background: "transparent",
              border: "1px solid #c8bfad",
              color: "#8a7f72",
              fontSize: "13px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              borderRadius: "2px",
              fontFamily: "'Georgia', serif",
              transition: "all 0.2s",
            }}
          >
            Reset List
          </button>
        </div>
      )}
    </div>
  );
}
