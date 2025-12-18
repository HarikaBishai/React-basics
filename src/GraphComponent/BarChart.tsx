import { useState } from "react";
import type { GraphDataT, TooltipT } from "./types";

const BarChart = ({ data }: { data: GraphDataT[] }) => {
  const maxCount = Math.max(...data.map((e) => e.count));
  const [tooltip, setTooltip] = useState<TooltipT>({
    show: false,
    x: 0,
    y: 0,
    text: "",
  });

  return (
    <div style={{ width: "500px", textAlign: "center" }}>
      <h2>Posts Ananlytics</h2>
      {tooltip.show && (
        <div
          style={{
            position: "absolute",
            zIndex: 10,
            top: tooltip.y,
            left: tooltip.x,
            color: "white",
            background: "black",
            border: "none",
            transform: "translate(-50%, -100%)",
            padding: "6px 12px",
            borderRadius: "4px",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {tooltip.text}
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          height: "300px",
          justifyContent: "space-between",
          borderBottom: "2px solid #ccc",
        }}
      >
        {data.map((e) => {
          const height = (e.count / maxCount) * 250;
          return (
            <div
              style={{
                width: "40px",
                height: `${height}px`,
                color: "steelblue",
                // transition: "0.3s",
                position: "relative",
              }}
              onMouseEnter={(event: React.MouseEvent) => {
                setTooltip({
                  show: true,
                  x: event.clientX,
                  y: event.clientY,
                  text: `User ${e.userId}: ${e.count}`,
                });
              }}
              onMouseLeave={() =>
                setTooltip((prev) => {
                  return { ...prev, show: false };
                })
              }
              key={e.userId}
            ></div>
          );
        })}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "10px",
        }}
      >
        {data.map((e) => {
          return (
            <div
              style={{
                width: "40px",
                transform: "rotate(-45deg)",
                transformOrigin: "top center",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              <span>User {e.userId}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default BarChart;
