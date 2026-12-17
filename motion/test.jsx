import React from "react";
import {
  registerRoot,
  Composition,
  AbsoluteFill,
  useCurrentFrame,
} from "remotion";
function Proof() {
  const f = useCurrentFrame(),
    x = 55 + (530 * f) / 59;
  return (
    <AbsoluteFill
      style={{
        background: "#080e1c",
        color: "white",
        font: "bold 24px sans-serif",
        padding: 40,
      }}
    >
      REMOTION &nbsp; / &nbsp; {String(f + 1).padStart(2, "0")}
      <svg width={640} height={360} style={{ position: "absolute", inset: 0 }}>
        <path d="M55 214H585" stroke="#65758a" />
        <path d={"M55 214H" + x} stroke="#2e5cff" strokeWidth={4} />
        <circle
          cx={x}
          cy={214 - 85 * Math.abs(Math.sin((f / 59) * Math.PI * 3))}
          r={20}
          fill="#2E5CFF"
        />
      </svg>
    </AbsoluteFill>
  );
}
registerRoot(() => (
  <Composition
    id="Proof"
    component={Proof}
    durationInFrames={60}
    fps={30}
    width={640}
    height={360}
  />
));
