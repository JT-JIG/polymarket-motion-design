import React from "react";
import {
  registerRoot,
  Composition,
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  Img,
  staticFile,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { Gradient } from "./Gradient";
import { glyphs, icon } from "./design.json";
import dots from "./dots.json";

const ready = delayRender("Inter");
new FontFace("Inter", `url(${staticFile("Inter.ttf")})`, { weight: "100 900" })
  .load()
  .then((f) => {
    document.fonts.add(f);
    continueRender(ready);
  })
  .catch(cancelRender);
const blue = "#2E5CFF",
  ink = "#0A1633",
  paper = "#f1f3f7",
  abs = (left, top, width, height) => ({
    position: "absolute",
    left,
    top,
    width,
    height,
  });
const mid = (x = 960, y = 540, s = 1) => ({
  ...abs(x, y),
  transform: `translate(-50%,-50%) scale(${s})`,
  whiteSpace: "nowrap",
});
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 3;
const Fill = ({ bg, children, style }) => (
  <AbsoluteFill style={{ background: bg, ...style }}>{children}</AbsoluteFill>
);
function Mark({
  x = 960,
  y = 540,
  w = 90,
  color = blue,
  solid = false,
  draw = 1,
  glow = 0,
}) {
  return (
    <svg
      viewBox="110 96 266 320"
      width={w}
      height={(w * 320) / 266}
      style={{
        ...mid(x, y),
        overflow: "visible",
        filter: glow ? "drop-shadow(0 0 " + glow + "px #7198ff)" : "none",
      }}
    >
      <path
        d={solid ? icon.split("ZM")[0] + "Z" : icon}
        fillRule="evenodd"
        fill={draw >= 1 ? color : "none"}
        stroke={draw < 1 ? color : "none"}
        pathLength="1"
        strokeDasharray={draw + " 1"}
        strokeWidth="9"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Phone({ profile, t, j }) {
  const e = ease(t),
    // Crop the nominal 1150px body at the right edge with a local camera zoom.
    crop = profile ? 1 : 1.09,
    w = profile ? 1020 : 1150,
    x = profile ? 780 : 700,
    y = profile ? 90 : 150,
    r = profile ? 116 : 152;
  const z = profile ? 1 + 0.04 * e : 1 + 0.03 * e;
  return (
    <Fill bg="black">
      {!profile && <Gradient light t={t} />}
      <div
        style={{
          ...abs(x, y, w, (w * 19.5) / 9),
          transformOrigin: profile ? "50% 26%" : "0 0",
          transform: "scale(" + z * crop + ")",
          borderRadius: r,
          background:
            "linear-gradient(118deg,#33383e 0%,#dedce2 3%,#746465 5%,#f7ece5 8%,#626a79 12%,#ededf2 17%,#534b50 22%,#ede5ed 29%,#897882 34%,#403940 39%,#acafb5 45%,#43464a 50%,#ccc 65%)",
          boxShadow: "-30px 48px 80px #10193344,inset 0 0 4px #fff",
        }}
      >
        {[226, 328, 470, 390].map((v, i) => (
          <div
            key={v}
            style={{
              ...abs(
                i === 3 ? w - 2 : -6,
                v,
                8,
                i === 0 ? 58 : i === 3 ? 172 : 110,
              ),
              borderRadius: 4,
              background:
                "linear-gradient(#999,#fff 4%,#574d50 13%,#aaa 85%,#333)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: 15,
            borderRadius: r - 15,
            background: profile ? "black" : "white",
            boxShadow: "0 0 0 6px #111",
            overflow: "hidden",
          }}
        >
          {profile ? (
            <Img
              src={staticFile("18-x-profile-full.jpg")}
              style={{ ...abs(0, 99 - 12 * e, "100%", "auto") }}
            />
          ) : (
            <div
              style={{
                ...abs(100 / crop - 15, (280 + 15 * (1 - ease(j / 5))) / crop - 15),
                transformOrigin: "top left",
                transform: "scale(" + 1 / crop + ")",
                color: "black",
              }}
            >
              {/* Fill only the outer contour of assets/icon-black.svg. */}
              <Mark x={45} y={54} w={90} solid color="black" />
              <div
                style={{
                  ...abs(-4, 119),
                  fontSize: 64,
                  lineHeight: 0.94,
                  fontWeight: 700,
                  letterSpacing: -2,
                }}
              >
                Poly
                <br />
                market
              </div>
              <div
                style={{
                  ...abs(0, 267),
                  fontSize: 22,
                  fontWeight: 500,
                  color: "#687381",
                }}
              >
                polymarket.com
              </div>
            </div>
          )}
          <div
            style={{
              ...abs(profile ? 86 : 145, profile ? 30 : 46),
              fontSize: profile ? 36 : 44,
              fontWeight: 650,
              color: profile ? "white" : "black",
            }}
          >
            9:41
          </div>
          <div
            style={{
              ...mid("50%", profile ? 50 : 70),
              width: profile ? 228 : 290,
              height: profile ? 62 : 83,
              background: profile ? "#070913" : "black",
              borderRadius: 60,
            }}
          >
            <div
              style={{
                ...mid("84%", "50%"),
                width: 25,
                height: 25,
                borderRadius: 30,
                background:
                  "radial-gradient(circle at 40% 38%,#273263,#040611 36%,#161b25 60%,black 75%)",
              }}
            />
          </div>
          {profile && (
            <svg width="151" height="40" style={abs(765, 31)} fill="white">
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={9 * i}
                  y={27 - 5 * i}
                  rx="2"
                  width="7"
                  height={6 + 5 * i}
                />
              ))}
              <path d="M45 14Q62 -1 79 14L75 18Q62 7 49 18ZM51 21Q62 11 73 21L69 25Q62 19 55 25ZM57 28Q62 23 67 28L62 34Z" />
              <rect
                x="91"
                y="9"
                rx="6"
                width="46"
                height="23"
                fill="none"
                stroke="#eee"
                strokeWidth="2"
              />
              <rect x="94" y="12" rx="4" width="40" height="17" />
              <rect x="140" y="16" width="3" height="9" />
            </svg>
          )}
        </div>
      </div>
    </Fill>
  );
}
function Type({ t, j }) {
  const z = 1 + 0.05 * t;
  return (
    <Fill bg="#05080F">
      <svg width="1920" height="1080">
        <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
          {glyphs.map(([path], i) => (
            <path key={i} d={path} fill="#1A2233" stroke="#384155" />
          ))}
          {glyphs.flatMap(([, points], i) =>
            points
              .filter((_, k) => k === 0 || k === 2)
              .map(([x], k) => (
                <path
                  key={i + "-" + k}
                  d={"M" + x + " -40v1170"}
                  stroke="#283143"
                  opacity=".65"
                />
              )),
          )}
          {[144, 296, 790, 872].map((y) => (
            <path key={y} d={"M-50 " + y + "h2020"} stroke="#273245" />
          ))}
          {glyphs.map(([, points], i) => (
            <g key={i} opacity={ease((j + 1 - (i % 5)) / 4)}>
              {points.map(([x, y], k) => (
                <rect
                  key={k}
                  x={x - 4}
                  y={y - 4}
                  width="8"
                  height="8"
                  fill="#0c101a"
                  stroke="#788193"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
      <Mark />
    </Fill>
  );
}
function MapScene({ t, j }) {
  const z = 1 + 0.03 * t;
  return (
    <Fill bg="#f5f6f8">
      <svg width="1920" height="1080">
        <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
          {dots.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1.3 + 1.7 * ease((j + 1 - (x - 310) / 170) / 3)}
              fill="#a6afc0"
            />
          ))}
        </g>
        {[
          [682, 437, "Politics", -54, 765, 307],
          [794, 701, "Sports", 58, 945, 698],
          [960, 384, "Crypto", -58, 1041, 411],
          [1238, 484, "Weather", 64, 1140, 626],
          [1462, 450, "Culture", -68, 1280, 272],
        ].map(([a, b, name, dy, c, d], i) => {
          const x = 960 + (a - 960) * z,
            y = 540 + (b - 540) * z,
            p = clamp((j + 1 - i) / 8);
          return (
            <g key={name}>
              <path
                d={`M${x} ${y} Q${c} ${d} 960 500`}
                fill="none"
                stroke={blue}
                strokeWidth="3"
                pathLength="1"
                strokeDasharray={ease(p) + " 1"}
              />
              <circle
                cx={x}
                cy={y}
                r={9 + 37 * p}
                stroke={blue}
                strokeWidth="2"
                opacity={1 - p}
                fill="none"
              />
              <circle
                cx={x}
                cy={y}
                r={6 + 6 * Math.sin(p * Math.PI)}
                fill={blue}
              />
              <text
                x={x}
                y={y + dy}
                fontSize="26"
                textAnchor="middle"
                fill={ink}
                stroke="#f5f6f8"
                strokeWidth="10"
                paintOrder="stroke"
              >
                {name}
              </text>
            </g>
          );
        })}
        <circle cx="960" cy="500" r="64" fill="#f5f6f8" />
      </svg>
      <Mark y={500} w={80 + 4 * Math.sin(t * Math.PI)} />
    </Fill>
  );
}
function Fan({ t, j }) {
  const crop = (x, y, w, h, l, top) => (
    <div style={{ ...abs(l, top, w, h), overflow: "hidden" }}>
      <Img
        src={staticFile("07-combos-live.jpg")}
        style={abs(-x, -y, 720, 1270)}
      />
    </div>
  );
  return (
    <Fill bg="#f3f3f4">
      <Mark y={254} w={80 + 6 * t} />
      {[-1, 1, 0].map((k) => {
        const p = ease((j + 1 - (k === 1 ? 1 : 0)) / 6);
        return (
          <div
            key={k}
            style={{
              ...abs(
                630 + 550 * k * p,
                437 + 46 * Math.abs(k) + 90 * (1 - p),
                660,
                334,
              ),
              borderRadius: 30,
              overflow: "hidden",
              background: "white",
              boxShadow: "0 14px 43px #0a163325",
              transform: `rotate(${k * 6 * p}deg) scale(${(0.82 + 0.18 * p) * (k ? 0.88 : 1)})`,
            }}
          >
            {k ? (
              <>
                {crop(49, k < 0 ? 641 : 708, 420, 60, 110, 76)}
                {crop(k < 0 ? 48 : 365, 778, 307, 89, 176, 173)}
              </>
            ) : (
              crop(30, 548, 660, 334, 0, 0)
            )}
          </div>
        );
      })}
    </Fill>
  );
}
function Spec({ t, j }) {
  return (
    <Fill bg="linear-gradient(130deg,#fbfbfc,#e9ecf2)">
      <svg width="1920" height="1080" stroke="#9aa4bd" fill="none">
        {[950, 1060, 1170].map((x) => (
          <path key={x} d={`M${x} 240v600`} />
        ))}
        {[430, 540, 650].map((y) => (
          <path key={y} d={`M560 ${y}h980`} />
        ))}
        <path d="M950 366h220m-220 -9v18m220 -18v18M886 430v220m-9 0h18m-18 -220h18" />
      </svg>
      <div
        style={{
          ...mid(
            1060,
            540,
            0.84 + 0.16 * ease(t * 2) + 0.04 * Math.sin(Math.PI * t),
          ),
          width: 220,
          height: 220,
          borderRadius: 48,
          background: blue,
          boxShadow: "0 10px 25px #2e5cff38",
        }}
      >
        <Mark x={110} y={110} w={98} color="white" />
      </div>
      {[
        ["Inter", 748, 515],
        ["Poly Blue #2E5CFF", 1214, 496],
        ["clearspace = mark height", 1214, 573],
      ].map(([s, x, y], i) => (
        <div
          key={s}
          style={{
            ...abs(x, y + 12 * (1 - t)),
            fontSize: 21,
            opacity: ease((j - i * 3) / 6),
          }}
        >
          {s}
        </div>
      ))}
    </Fill>
  );
}
function Shot({ name, len }) {
  const j = useCurrentFrame(),
    t = j / (len - 1),
    e = ease(t);
  switch (name) {
    case "Splash":
    case "Profile":
      return <Phone profile={name === "Profile"} t={t} j={j} />;
    case "Construction":
      return <Type t={t} j={j} />;
    case "Map":
      return <MapScene t={t} j={j} />;
    case "Spec":
      return <Spec t={t} j={j} />;
    case "Combos":
      return <Fan t={t} j={j} />;
    case "Gradient":
      return (
        <Fill>
          <Gradient t={t} />
          <Mark color="black" solid w={100 + 3 * e} />
        </Fill>
      );
    case "Pills":
      return (
        <Fill bg={paper}>
          <div style={{ ...mid(1120 - 135 * t), display: "flex", gap: 20 }}>
            {["PREDICT", "TRADE", "", "MARKETS"].map((s, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 40,
                  height: 170,
                  padding: "0 56px",
                  fontSize: 51,
                  letterSpacing: -2,
                  fontWeight: 660,
                  display: "flex",
                  alignItems: "center",
                  background:
                    i === 1
                      ? `linear-gradient(110deg,${blue} ${t * 150 - 36}%,#668aff ${t * 150 - 14}%,${blue} ${t * 150}%)`
                      : "#dee2e9",
                  color: i === 1 ? "white" : "black",
                }}
              >
                {s || <Img width={604} src={staticFile("logo-black.svg")} />}
              </div>
            ))}
          </div>
        </Fill>
      );
    case "Words":
      return (
        <Fill bg="black">
          <div
            style={{
              ...mid(),
              color: "white",
              fontSize: 30,
              display: "flex",
              alignItems: "center",
              gap: 50,
            }}
          >
            {[
              "politics",
              "sports",
              "crypto",
              "",
              "culture",
              "weather",
              "world",
            ].map((s, i) =>
              s ? (
                <span
                  key={s}
                  style={{
                    transform:
                      "translateY(" +
                      15 * (1 - ease((j + 1 - i * 0.4) / 4)) +
                      "px)",
                  }}
                >
                  {s}
                </span>
              ) : (
                <div
                  key="m"
                  style={{ width: 70, height: 80, position: "relative" }}
                >
                  <Mark color="white" x={35} y={40} w={52 + 18 * e} />
                </div>
              ),
            )}
          </div>
        </Fill>
      );
    case "Checklist":
      return (
        <Fill bg="white">
          <div
            style={{
              ...mid(),
              width: 1810 * e,
              height: 1.5,
              background: "#a5adbf",
            }}
          />
          <div
            style={{
              ...mid(),
              height: 960 * e,
              width: 1.5,
              background: "#a5adbf",
            }}
          />
          {["Politics", "Sports", "Crypto", "Culture"].map((s, i) => (
            <div
              key={s}
              style={{
                ...abs(852, 216 + i * 46, 216, 41),
                background: paper,
                fontSize: 23,
                borderRadius: 7,
                padding: "5px 14px",
              }}
            >
              <span
                style={{
                  color: blue,
                  display: "inline-block",
                  transform: "scale(" + ease((j - i + 1) / 3) + ")",
                }}
              >
                ✓　
              </span>
              {s}
            </div>
          ))}
          <Mark color="black" w={70 + 20 * e} />
          <span style={{ ...mid(960, 675), background: "white", fontSize: 21 }}>
            building prediction markets
          </span>
        </Fill>
      );
    case "Ticker":
      return (
        <Fill bg="black">
          <Mark w={78 + 9 * t} color="white" />
          <div
            style={{
              ...mid(1030 - 160 * t, 680),
              color: "white",
              fontSize: 32,
            }}
          >
            {[
              "BTC Up or Down 52c",
              "Election 65c",
              "Fed decision 81c",
              "Champions League 44c",
              "Weather NYC 37c",
            ].map((s, i) => (
              <span
                key={s}
                style={{
                  marginRight: 36,
                  color: i === 2 ? "#809eff" : "white",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </Fill>
      );
    case "Trio":
      return (
        <Fill bg={`linear-gradient(#05091b,#2e5cff ${57 - 9 * t}%,#e2eeff)`}>
          <div
            style={{
              ...mid(803 - 230 * (1 - e), 612),
              width: 720,
              height: 170,
              border: "2px solid #ffffff77",
              borderRadius: 90,
              background: "#ffffff42",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 120,
                  height: 120,
                  overflow: "hidden",
                  background: "#060910",
                  borderRadius: 28,
                  transform: `scale(${0.78 + 0.22 * ease((j + 1 - i) / 3) + 0.04 * Math.sin(Math.PI * t)})`,
                }}
              >
                {i === 2 ? (
                  <Img width={120} src={staticFile("icon-blue.svg")} />
                ) : (
                  <svg
                    width="120"
                    height="120"
                    fill="none"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  >
                    <path
                      d={
                        i
                          ? "M25 91V28M24 91H97M34 72L53 49L69 61L96 29"
                          : "M93 47V36H27V88H93V48H27M94 60H71V76H94"
                      }
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </Fill>
      );
    case "Draw": {
      const p = ease((j - 5) / 7),
        s = ease((j - 5) / 3);
      return (
        <Fill bg="black">
          <div
            style={{
              ...mid(960 - 41 * p, 540 + 9 * p),
              background: blue,
              width: 202 * s,
              height: 202 * s,
              borderRadius: 38,
            }}
          />
          <Mark
            x={960 - 41 * p}
            y={540 + 9 * p}
            color={j >= 6 ? "white" : blue}
            draw={clamp((j + 1) / 6)}
            w={108 + 29 * p}
          />
        </Fill>
      );
    }
    case "Chat":
      return (
        <Fill bg={paper}>
          <div
            style={{
              ...abs(665 + 350 * (1 - e), 465, 1570, 154),
              background: "#dfe3ed",
              borderRadius: 90,
            }}
          >
            <Mark color="black" x={90} y={77} w={64} />
            <span style={{ ...abs(176, 44), fontSize: 51, letterSpacing: -2 }}>
              {"Ask anything…".slice(0, Math.ceil(13 * ease(t * 1.3)))}
              <span style={{ color: j % 8 < 6 ? blue : "transparent" }}>|</span>
            </span>
          </div>
        </Fill>
      );
    case "Probability":
      return (
        <Fill bg="black">
          {["YES", "NO"].map((s, i) => (
            <div
              key={s}
              style={{
                ...mid(960, i ? 852 : 228),
                fontSize: 366,
                lineHeight: 1,
                letterSpacing: -16,
                fontWeight: 560,
                display: "flex",
                color: "#4A4A4A",
                gap: 52,
              }}
            >
              {s}
              <div
                style={{
                  height: 366,
                  overflow: "hidden",
                  color: blue,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <div
                  style={{
                    transform: "translateY(" + -366 * ease((j - 8) / 8) + "px)",
                  }}
                >
                  {i ? 35 : 65}
                  <br />
                  {i ? 28 : 72}
                </div>
              </div>
              <span style={{ marginLeft: -38 }}>c</span>
            </div>
          ))}
          {[438, 642].map((y) => (
            <div
              key={y}
              style={{
                ...mid(960, y),
                width: 1760 * e,
                height: 2,
                background: "#343e54",
              }}
            />
          ))}
          <Mark w={90 + 5 * t} />
        </Fill>
      );
    case "Tower":
      return (
        <Fill bg="black">
          <Img
            src={staticFile("tower.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: "scale(" + (1 + 0.05 * t) + ")",
            }}
          />
          <Mark
            x={959}
            y={521}
            w={79 + 3 * t}
            color="white"
            glow={18 + 16 * (1 - e)}
          />
        </Fill>
      );
    case "List":
      return (
        <Fill bg={`linear-gradient(${128 + t * 14}deg,#DCE9FF,#A9C6FF)`}>
          {[
            "Politics",
            "Sports",
            "Crypto",
            "Culture",
            "",
            "Finance",
            "Economics",
            "Weather",
            "World",
          ].map((s, i) =>
            s ? (
              <div
                key={i}
                style={{
                  ...abs(
                    857 + 40 * (1 - ease((j + 2 - i * 0.65) / 7)),
                    102 + i * 100,
                  ),
                  fontSize: 63,
                  letterSpacing: -3,
                  opacity: 0.23 + 0.77 * Math.exp(-0.22 * (i - 8 * t) ** 2),
                }}
              >
                {s}
              </div>
            ) : (
              <Mark
                key={i}
                x={898}
                y={540}
                w={65 + 7 * Math.sin(t * Math.PI)}
                color={ink}
              />
            ),
          )}
        </Fill>
      );
    case "Lockup":
      return (
        <Fill bg="black">
          <div
            style={{
              ...mid(),
              filter:
                "drop-shadow(0 0 " + (12 + 16 * (1 - e)) + "px #4163ff70)",
            }}
          >
            <Img
              src={staticFile("logo-white.svg")}
              style={{
                display: "block",
                width: 620,
                clipPath: "inset(0 " + 81 * (1 - ease(j / 13.5)) + "% 0 0)",
              }}
            />
          </div>
        </Fill>
      );
    default:
      throw Error(name);
  }
}
const cuts = [
  0, 12, 17, 24, 32, 37, 42, 47, 60, 67, 75, 93, 104, 115, 128, 141, 156, 173,
  210,
];
const shots =
  "Splash Pills Words Checklist Combos Ticker Trio Draw Profile Chat Probability Construction Tower Map Gradient Spec List Lockup".split(
    " ",
  );
// This composition contains only the phone and background, even at the loop seam.
function Opening() {
  const j = useCurrentFrame();
  return (
    <Fill bg="white" style={{ fontFamily: "Inter", fontWeight: 500, color: ink }}>
      <Phone profile={false} t={j / (cuts[1] - 1)} j={j} />
    </Fill>
  );
}

function Film() {
  if (useCurrentFrame() < cuts[1]) return <Opening />;
  return (
    <Fill
      bg="black"
      style={{ fontFamily: "Inter", fontWeight: 500, color: ink }}
    >
      {shots.map((name, i) => i > 0 && (
        <Sequence
          key={name}
          name={name}
          from={cuts[i]}
          durationInFrames={cuts[i + 1] - cuts[i]}
        >
          <Shot name={name} len={cuts[i + 1] - cuts[i]} />
        </Sequence>
      ))}
    </Fill>
  );
}
registerRoot(() => (
  <>
  <Composition id="Opening" component={Opening} durationInFrames={12}
    fps={30} width={1920} height={1080} />
  <Composition
    id="Poly"
    component={Film}
    durationInFrames={210}
    fps={30}
    width={1920}
    height={1080}
  />
  </>
));
