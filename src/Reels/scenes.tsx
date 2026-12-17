import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CARD_RATIO,
  pop,
  CardFace,
  ease,
  Hand,
  handsSrc,
  Photo,
  Pill,
  Serif,
  Tick,
  usePop,
  useSmooth,
} from "./parts";
import { SAFE, THEMES, type Theme } from "./theme";

type Labelled = { slug: string; label: string };

export type Scene =
  | { type: "title"; kicker?: string; title: string; sub?: string; cards?: string[]; dur?: number }
  | { type: "fan"; cards: string[]; caption?: string; sub?: string; dur?: number }
  | { type: "card"; slug: string; label: string; note?: string; hands?: boolean; dur?: number }
  | { type: "hands"; slug: string; label: string; note?: string; dur?: number }
  | { type: "photo"; src: string; label: string; note?: string; dur?: number }
  | { type: "grid"; cards: string[]; caption?: string; dur?: number }
  | { type: "carousel"; cards: Labelled[]; caption?: string; dur?: number }
  | { type: "age"; n: string; label: string; cards: string[]; dur?: number }
  | { type: "pun"; pun: string; rest: string; slug: string; dur?: number }
  | { type: "versus"; a: Labelled; b: Labelled; question: string; dur?: number }
  | { type: "print"; slug: string; dur?: number }
  | { type: "phone"; slug: string; name: string; dur?: number }
  | { type: "step"; n: number; title: string; text: string; slug?: string; dur?: number }
  | { type: "buy"; websiteOnly?: boolean; dur?: number }
  | { type: "end"; line?: string; dur?: number };

export const sceneDuration = (s: Scene): number => {
  if (s.dur) return s.dur;
  switch (s.type) {
    case "title":
      return 75;
    case "fan":
      return 100;
    case "card":
      return s.hands ? 120 : 85;
    case "hands":
    case "photo":
      return 90;
    case "grid":
      return 105;
    case "carousel":
      return s.cards.length * 48 + 20;
    case "age":
      return 80;
    case "pun":
      return 85;
    case "versus":
      return 135;
    case "print":
      return 175;
    case "phone":
      return 205;
    case "step":
      return 95;
    case "buy":
      return s.websiteOnly ? 110 : 150;
    case "end":
      return 105;
  }
};

type Colors = (typeof THEMES)[Theme];

const Safe: React.FC<{ children: React.ReactNode; gap?: number }> = ({
  children,
  gap = 30,
}) => (
  <AbsoluteFill
    style={{
      paddingTop: SAFE.top,
      paddingBottom: SAFE.bottom,
      paddingLeft: SAFE.side,
      paddingRight: SAFE.side,
      alignItems: "center",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </AbsoluteFill>
);

const rise = (p: number, by = 60): React.CSSProperties => ({
  opacity: Math.min(1, p * 1.4),
  transform: `translateY(${(1 - p) * by}px)`,
});

// --- scenes ------------------------------------------------------------

const Title: React.FC<{ s: Extract<Scene, { type: "title" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const a = useSmooth(0);
  const b = useSmooth(6);
  const d = useSmooth(12);
  const cards = s.cards ?? [];
  return (
    <Safe gap={26}>
      {s.kicker ? (
        <div style={rise(a)}>
          <Serif size={46} color={c.text} italic>
            {s.kicker}
          </Serif>
        </div>
      ) : null}
      <div style={rise(b, 80)}>
        <Hand size={s.title.length > 26 ? 130 : 158} color={c.text}>
          {s.title}
        </Hand>
      </div>
      {s.sub ? (
        <div style={{ ...rise(d), maxWidth: 820 }}>
          <Serif size={42} color={c.text}>
            {s.sub}
          </Serif>
        </div>
      ) : null}
      {cards.length ? <MiniRow cards={cards} delay={16} /> : null}
    </Safe>
  );
};

const MiniRow: React.FC<{ cards: string[]; delay: number }> = ({
  cards,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = cards.length;
  const w = n > 3 ? 200 : 240;
  return (
    <div style={{ display: "flex", marginTop: 30 }}>
      {cards.map((slug, i) => {
        const p = pop(frame, fps, delay + i * 5, 13);
        const mid = (n - 1) / 2;
        return (
          <div
            key={slug}
            style={{
              marginLeft: i === 0 ? 0 : -w * 0.18,
              transform: `translateY(${(1 - p) * 300 + Math.abs(i - mid) * 18}px) rotate(${(i - mid) * 6}deg)`,
              opacity: Math.min(1, p * 2),
              zIndex: n - Math.abs(Math.round(i - mid)),
            }}
          >
            <CardFace slug={slug} width={w} />
          </div>
        );
      })}
    </div>
  );
};

const Fan: React.FC<{ s: Extract<Scene, { type: "fan" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const open = usePop(8, 16);
  const head = useSmooth(0);
  const subIn = useSmooth(20);
  const n = s.cards.length;
  const w = n >= 5 ? 360 : 400;
  const h = w * CARD_RATIO;
  const mid = (n - 1) / 2;
  const sway = Math.sin(frame / 22) * 1.2;
  return (
    <Safe gap={40}>
      {s.caption ? (
        <div style={rise(head)}>
          <Hand size={112} color={c.text}>
            {s.caption}
          </Hand>
        </div>
      ) : null}
      <div style={{ position: "relative", width: 900, height: h + 120 }}>
        {s.cards.map((slug, i) => {
          const k = i - mid;
          return (
            <div
              key={slug}
              style={{
                position: "absolute",
                left: 450 - w / 2,
                top: 60,
                transformOrigin: "50% 140%",
                transform: `translateX(${k * open * 96}px) translateY(${Math.abs(k) * open * 16}px) rotate(${k * open * 9 + sway}deg)`,
              }}
            >
              <CardFace slug={slug} width={w} />
            </div>
          );
        })}
      </div>
      {s.sub ? (
        <div style={rise(subIn)}>
          <Serif size={42} color={c.text} italic>
            {s.sub}
          </Serif>
        </div>
      ) : null}
    </Safe>
  );
};

const Spotlight: React.FC<{
  s: Extract<Scene, { type: "card" }>;
  c: Colors;
  dur: number;
}> = ({ s, c, dur }) => {
  const frame = useCurrentFrame();
  const land = usePop(0, 18);
  const head = useSmooth(6);
  const noteIn = useSmooth(16);
  const zoom = interpolate(frame, [0, dur], [1, 1.05]);
  const swap = s.hands ? ease(frame, [dur * 0.5 - 8, dur * 0.5 + 8], [0, 1]) : 0;
  return (
    <Safe gap={34}>
      <div style={rise(head)}>
        <Hand size={s.label.length > 30 ? 92 : 108} color={c.text}>
          {s.label}
        </Hand>
      </div>
      <div style={{ position: "relative", width: 640, height: 800 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: 1 - swap,
            transform: `translateY(${(1 - land) * 140}px) rotate(${(1 - land) * 6}deg) scale(${zoom})`,
          }}
        >
          <CardFace slug={s.slug} width={560} />
        </div>
        {s.hands ? (
          <div style={{ position: "absolute", inset: 0, opacity: swap }}>
            <Photo src={handsSrc(s.slug)} width={640} zoom={zoom} />
          </div>
        ) : null}
      </div>
      {s.note ? (
        <div style={rise(noteIn)}>
          <Serif size={40} color={c.text} italic>
            {s.note}
          </Serif>
        </div>
      ) : null}
    </Safe>
  );
};

const PhotoScene: React.FC<{
  src: string;
  label: string;
  note?: string;
  c: Colors;
  dur: number;
}> = ({ src, label, note, c, dur }) => {
  const frame = useCurrentFrame();
  const head = useSmooth(4);
  const land = useSmooth(0);
  const noteIn = useSmooth(14);
  return (
    <Safe gap={34}>
      <div style={rise(head)}>
        <Hand size={label.length > 30 ? 92 : 108} color={c.text}>
          {label}
        </Hand>
      </div>
      <div style={rise(land, 100)}>
        <Photo
          src={src}
          width={700}
          zoom={interpolate(frame, [0, dur], [1.02, 1.1])}
        />
      </div>
      {note ? (
        <div style={rise(noteIn)}>
          <Serif size={40} color={c.text} italic>
            {note}
          </Serif>
        </div>
      ) : null}
    </Safe>
  );
};

const Grid: React.FC<{ s: Extract<Scene, { type: "grid" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const head = useSmooth(0);
  const w = 350;
  return (
    <Safe gap={44}>
      {s.caption ? (
        <div style={rise(head)}>
          <Hand size={108} color={c.text}>
            {s.caption}
          </Hand>
        </div>
      ) : null}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(2, ${w}px)`,
          gap: 40,
        }}
      >
        {s.cards.slice(0, 4).map((slug, i) => {
          const p = pop(frame, fps, 6 + i * 7, 12);
          const bob = Math.sin((frame + i * 20) / 18) * 4;
          return (
            <div
              key={slug}
              style={{
                transform: `scale(${p}) rotate(${(i % 2 ? 2 : -2) + bob * 0.2}deg)`,
              }}
            >
              <CardFace slug={slug} width={w} />
            </div>
          );
        })}
      </div>
    </Safe>
  );
};

const Carousel: React.FC<{
  s: Extract<Scene, { type: "carousel" }>;
  c: Colors;
  dur: number;
}> = ({ s, c, dur }) => {
  const frame = useCurrentFrame();
  const n = s.cards.length;
  const hold = (dur - 20) / n;
  const k = Math.min(n - 1, Math.floor(frame / hold));
  const local = frame - k * hold;
  const p = k === 0 ? 0 : k - 1 + ease(local, [0, 16], [0, 1]);
  const head = useSmooth(0);
  const w = 540;
  const current = Math.round(p);
  const labelFade = interpolate(Math.abs(p - current), [0, 0.3], [1, 0], {
    extrapolateRight: "clamp",
  });
  return (
    <Safe gap={36}>
      {s.caption ? (
        <div style={rise(head)}>
          <Hand size={104} color={c.text}>
            {s.caption}
          </Hand>
        </div>
      ) : null}
      <div style={{ position: "relative", width: 900, height: w * CARD_RATIO + 20 }}>
        {s.cards.map((card, i) => {
          const d = i - p;
          if (Math.abs(d) > 1.6) return null;
          const scale = interpolate(Math.abs(d), [0, 1], [1, 0.7], {
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={card.slug}
              style={{
                position: "absolute",
                left: 450 - w / 2,
                top: 10,
                zIndex: 10 - Math.round(Math.abs(d) * 3),
                opacity: interpolate(Math.abs(d), [0, 1, 1.6], [1, 0.75, 0]),
                transform: `translateX(${d * 470}px) scale(${scale}) rotate(${d * 4}deg)`,
              }}
            >
              <CardFace slug={card.slug} width={w} />
            </div>
          );
        })}
      </div>
      <div style={{ opacity: labelFade, height: 110, display: "flex", alignItems: "center" }}>
        <Hand size={s.cards[current].label.length > 30 ? 70 : 84} color={c.text}>
          {s.cards[current].label}
        </Hand>
      </div>
    </Safe>
  );
};

const Age: React.FC<{ s: Extract<Scene, { type: "age" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const num = usePop(0, 9);
  const lab = useSmooth(8);
  return (
    <Safe gap={34}>
      <div
        style={{
          width: 250,
          height: 250,
          borderRadius: 250,
          backgroundColor: c.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${num}) rotate(${(1 - num) * -40}deg)`,
        }}
      >
        <Hand size={200} color={c.accentText} style={{ marginTop: 10 }}>
          {s.n}
        </Hand>
      </div>
      <div style={rise(lab)}>
        <Hand size={96} color={c.text}>
          {s.label}
        </Hand>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        {s.cards.map((slug, i) => {
          const p = pop(frame, fps, 12 + i * 6, 14);
          return (
            <div
              key={slug}
              style={{
                transform: `translateY(${(1 - p) * 400}px) rotate(${i ? 4 : -4}deg)`,
              }}
            >
              <CardFace slug={slug} width={s.cards.length > 1 ? 390 : 480} />
            </div>
          );
        })}
      </div>
    </Safe>
  );
};

const Pun: React.FC<{ s: Extract<Scene, { type: "pun" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const word = usePop(0, 8);
  const rest = useSmooth(10);
  const card = usePop(18, 15);
  const wobble = Math.sin(frame / 6) * Math.max(0, 1 - frame / 40) * 6;
  return (
    <Safe gap={18}>
      <div style={{ transform: `scale(${word}) rotate(${wobble}deg)` }}>
        <Hand size={230} color={c.accent}>
          {s.pun}
        </Hand>
      </div>
      <div style={rise(rest)}>
        <Hand size={92} color={c.text}>
          {s.rest}
        </Hand>
      </div>
      <div
        style={{
          marginTop: 20,
          transform: `translateY(${(1 - card) * 700}px) rotate(${(1 - card) * 10 - 2}deg)`,
        }}
      >
        <CardFace slug={s.slug} width={470} />
      </div>
    </Safe>
  );
};

const Versus: React.FC<{ s: Extract<Scene, { type: "versus" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const head = useSmooth(0);
  const pa = usePop(6, 14);
  const pb = usePop(12, 14);
  const or = usePop(22, 9);
  const foot = useSmooth(30);
  const pickA = ease(frame, [45, 55], [0, 1]) - ease(frame, [70, 80], [0, 1]);
  const pickB = ease(frame, [80, 90], [0, 1]) - ease(frame, [105, 115], [0, 1]);
  const side = (card: Labelled, p: number, pick: number, letter: string, dir: number) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 26,
        transform: `translateX(${(1 - p) * dir * 600}px) scale(${1 + pick * 0.07})`,
      }}
    >
      <CardFace slug={card.slug} width={380} />
      <Pill bg={c.accent} color={c.accentText} size={52}>
        {letter}
      </Pill>
      <Hand size={56} color={c.text} style={{ width: 390 }}>
        {card.label}
      </Hand>
    </div>
  );
  return (
    <Safe gap={40}>
      <div style={rise(head)}>
        <Hand size={110} color={c.text}>
          {s.question}
        </Hand>
      </div>
      <div style={{ display: "flex", gap: 70, position: "relative" }}>
        {side(s.a, pa, pickA, "A", -1)}
        {side(s.b, pb, pickB, "B", 1)}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 380 * CARD_RATIO * 0.5,
            width: 120,
            height: 120,
            marginLeft: -60,
            marginTop: -60,
            borderRadius: 120,
            backgroundColor: c.accentText,
            border: `5px solid ${c.accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${or})`,
          }}
        >
          <Hand size={64} color={c.accent}>
            or
          </Hand>
        </div>
      </div>
      <div style={rise(foot)}>
        <Serif size={40} color={c.text} italic>
          Tell us A or B in the comments
        </Serif>
      </div>
    </Safe>
  );
};

const LogoBack: React.FC<{ width: number }> = ({ width }) => (
  <div
    style={{
      width,
      height: width * CARD_RATIO,
      backgroundColor: "#FFFFFF",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-end",
      paddingBottom: width * 0.18,
    }}
  >
    <Img src={staticFile("brand/logo.png")} style={{ width: width * 0.36 }} />
  </div>
);

const Print: React.FC<{ s: Extract<Scene, { type: "print" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const w = 360;
  const h = w * CARD_RATIO;
  const appear = useSmooth(0);
  const fold = ease(frame, [55, 95], [0, 1]);
  const slide = ease(frame, [100, 125], [0, 1]);
  const grow = ease(frame, [115, 150], [1, 1.3]);
  const steps = [
    { t: "Print it", sub: "On A4 card, at 100% scale", at: [0, 50] },
    { t: "Fold it", sub: "Down the centre, design on the front", at: [50, 110] },
    { t: "Give it", sub: "The same day you order", at: [110, 999] },
  ];
  return (
    <Safe gap={50}>
      <div style={{ position: "relative", height: 210, width: 900 }}>
        {steps.map((st) => {
          const o =
            ease(frame, [st.at[0], st.at[0] + 10], [0, 1]) -
            ease(frame, [st.at[1] - 6, st.at[1] + 4], [0, 1]);
          return (
            <div
              key={st.t}
              style={{
                position: "absolute",
                inset: 0,
                opacity: o,
                transform: `translateY(${(1 - o) * 20}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Hand size={130} color={c.text}>
                {st.t}
              </Hand>
              <Serif size={42} color={c.text} italic>
                {st.sub}
              </Serif>
            </div>
          );
        })}
      </div>
      <div
        style={{
          width: 900,
          height: h * 1.3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 2200,
          opacity: appear,
        }}
      >
        {frame < 100 ? (
          <div
            style={{
              display: "flex",
              transformStyle: "preserve-3d",
              transform: `translateY(${(1 - appear) * 80}px)`,
            }}
          >
            {/* the logo half folds away behind the design */}
            <div
              style={{
                transformOrigin: "100% 50%",
                transform: `rotateY(${-fold * 180}deg)`,
                backfaceVisibility: "hidden",
                boxShadow: "0 30px 60px rgba(20,35,80,0.25)",
              }}
            >
              <LogoBack width={w} />
            </div>
            <div style={{ boxShadow: "0 30px 60px rgba(20,35,80,0.25)" }}>
              <CardFace slug={s.slug} width={w} shadow={false} />
            </div>
          </div>
        ) : (
          <div
            style={{
              transform: `translateX(${((1 - slide) * w) / 2}px) scale(${grow}) rotate(${(grow - 1) * -8}deg)`,
            }}
          >
            <CardFace slug={s.slug} width={w} />
          </div>
        )}
      </div>
    </Safe>
  );
};

const Phone: React.FC<{ s: Extract<Scene, { type: "phone" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const appear = useSmooth(0);
  const sheet = ease(frame, [75, 92], [0, 1]);
  const done = ease(frame, [135, 150], [0, 1]);
  const tap = (at: number) => {
    const t = frame - at;
    if (t < 0 || t > 16) return null;
    return {
      scale: interpolate(t, [0, 16], [0.4, 1.6]),
      opacity: interpolate(t, [0, 4, 16], [0, 0.55, 0]),
    };
  };
  const tap1 = tap(58);
  const tap2 = tap(118);
  const steps = [
    { t: "1. Pick your card", at: [0, 75] },
    { t: "2. Add to basket and pay", at: [75, 135] },
    { t: "3. Download straight away", at: [135, 999] },
  ];
  const W = 520;
  const H = 1000;
  const blue = "#2B54AF";
  return (
    <Safe gap={30}>
      <div style={{ position: "relative", height: 110, width: 900 }}>
        {steps.map((st) => {
          const o =
            ease(frame, [st.at[0], st.at[0] + 10], [0, 1]) -
            ease(frame, [st.at[1] - 6, st.at[1] + 4], [0, 1]);
          return (
            <div key={st.t} style={{ position: "absolute", inset: 0, opacity: o }}>
              <Hand size={96} color={c.text}>
                {st.t}
              </Hand>
            </div>
          );
        })}
      </div>
      <div
        style={{
          width: W,
          height: H,
          borderRadius: 64,
          border: "14px solid #1E2433",
          backgroundColor: "#FBF8F1",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 40px 80px rgba(20,35,80,0.3)",
          ...rise(appear, 120),
        }}
      >
        <div
          style={{
            margin: "34px 26px 0",
            padding: "14px 0",
            borderRadius: 40,
            backgroundColor: "#ECE6DA",
            fontFamily: "Lora",
            fontSize: 26,
            color: "#4A4A4A",
            textAlign: "center",
          }}
        >
          elderberrieblue.com
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, marginTop: 30 }}>
          <CardFace slug={s.slug} width={300} />
          <div style={{ fontFamily: "Lora", fontSize: 30, color: blue, textAlign: "center", padding: "0 30px", marginTop: 10 }}>
            {s.name}
          </div>
          <div style={{ fontFamily: "Lora", fontStyle: "italic", fontSize: 24, color: "#555" }}>
            Printable card, instant download
          </div>
          <div style={{ position: "relative", marginTop: 8 }}>
            <Pill bg={blue} color="#FBF8F1" size={46}>
              Add to basket
            </Pill>
            {tap1 ? (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 110,
                  height: 110,
                  margin: -55,
                  borderRadius: 110,
                  backgroundColor: "#1E2433",
                  opacity: tap1.opacity,
                  transform: `scale(${tap1.scale})`,
                }}
              />
            ) : null}
          </div>
        </div>
        {/* basket / checkout sheet */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 520,
            backgroundColor: "#FFFFFF",
            borderRadius: "40px 40px 0 0",
            boxShadow: "0 -10px 40px rgba(0,0,0,0.15)",
            transform: `translateY(${(1 - sheet) * 560}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "40px 30px",
            gap: 26,
          }}
        >
          <div style={{ opacity: 1 - done, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, position: "absolute", top: 40, left: 30, right: 30 }}>
            <div style={{ fontFamily: "Lora", fontSize: 34, color: blue }}>Your basket</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <CardFace slug={s.slug} width={90} shadow={false} />
              <div style={{ fontFamily: "Lora", fontSize: 24, color: "#333", maxWidth: 300 }}>{s.name}</div>
            </div>
            <div style={{ position: "relative", marginTop: 20 }}>
              <Pill bg={blue} color="#FBF8F1" size={46}>
                Checkout
              </Pill>
              {tap2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 110,
                    height: 110,
                    margin: -55,
                    borderRadius: 110,
                    backgroundColor: "#1E2433",
                    opacity: tap2.opacity,
                    transform: `scale(${tap2.scale})`,
                  }}
                />
              ) : null}
            </div>
          </div>
          <div style={{ opacity: done, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, position: "absolute", top: 50, left: 30, right: 30, transform: `scale(${0.9 + done * 0.1})` }}>
            <Tick size={110} color="#FFFFFF" bg="#4F9A5B" />
            <div style={{ fontFamily: "Lora", fontSize: 34, color: blue }}>Your card is ready</div>
            <Pill bg={blue} color="#FBF8F1" size={46}>
              Download PDF
            </Pill>
            <div style={{ fontFamily: "Lora", fontStyle: "italic", fontSize: 22, color: "#555" }}>
              The link is in your email too
            </div>
          </div>
        </div>
      </div>
    </Safe>
  );
};

const Step: React.FC<{ s: Extract<Scene, { type: "step" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const num = usePop(0, 10);
  const t = useSmooth(6);
  const x = useSmooth(12);
  const img = usePop(16, 15);
  return (
    <Safe gap={30}>
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 180,
          backgroundColor: c.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${num})`,
        }}
      >
        <Hand size={130} color={c.accentText} style={{ marginTop: 6 }}>
          {String(s.n)}
        </Hand>
      </div>
      <div style={rise(t)}>
        <Hand size={s.title.length > 22 ? 96 : 116} color={c.text}>
          {s.title}
        </Hand>
      </div>
      <div style={{ ...rise(x), maxWidth: 860 }}>
        <Serif size={44} color={c.text}>
          {s.text}
        </Serif>
      </div>
      {s.slug ? (
        <div style={{ marginTop: 10, transform: `translateY(${(1 - img) * 500}px) rotate(-3deg)` }}>
          <CardFace slug={s.slug} width={380} />
        </div>
      ) : null}
    </Safe>
  );
};

const Buy: React.FC<{ s: Extract<Scene, { type: "buy" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const head = useSmooth(0);
  const p1 = usePop(8, 16);
  const p2 = usePop(22, 16);
  const foot = useSmooth(40);
  const panel = (
    p: number,
    dir: number,
    title: string,
    pill: string,
    text: string,
  ) => (
    <div
      style={{
        width: 900,
        padding: "38px 40px 42px",
        borderRadius: 44,
        backgroundColor: c.soft,
        border: `4px solid ${c.accent}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity: Math.min(1, p * 1.5),
        transform: `translateX(${(1 - p) * dir * 900}px)`,
      }}
    >
      <Hand size={84} color={c.text}>
        {title}
      </Hand>
      <Pill bg={c.accent} color={c.accentText} size={58}>
        {pill}
      </Pill>
      <Serif size={38} color={c.text}>
        {text}
      </Serif>
    </div>
  );
  return (
    <Safe gap={34}>
      <div style={rise(head)}>
        <Hand size={120} color={c.text}>
          {s.websiteOnly ? "How to buy" : "Two ways to buy"}
        </Hand>
      </div>
      {panel(
        p1,
        -1,
        "On our website",
        "elderberrieblue.com",
        "Add to basket, pay, and download straight away",
      )}
      {s.websiteOnly
        ? null
        : panel(
            p2,
            1,
            "On Etsy",
            "ElderberrieBlue",
            "Search our shop name, buy, then download from your Purchases",
          )}
      <div style={rise(foot)}>
        <Serif size={38} color={c.text} italic>
          Print at home on A4, fold to A5
        </Serif>
      </div>
    </Safe>
  );
};

const End: React.FC<{ s: Extract<Scene, { type: "end" }>; c: Colors }> = ({
  s,
  c,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = usePop(0, 12);
  const l1 = useSmooth(30);
  const l2 = useSmooth(38);
  const l3 = useSmooth(48);
  const words = ["Download", "Print", "Fold", "Give"];
  return (
    <Safe gap={26}>
      <div
        style={{
          width: 300,
          height: 300,
          borderRadius: 300,
          overflow: "hidden",
          backgroundColor: "#FBF8F1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 50px rgba(20,35,80,0.18)",
          transform: `scale(${logo})`,
        }}
      >
        <Img src={staticFile("brand/logo.png")} style={{ width: 400, height: 400, maxWidth: "none" }} />
      </div>
      <div style={{ display: "flex", gap: 18 }}>
        {words.map((w, i) => {
          const p = pop(frame, fps, 8 + i * 6, 12);
          return (
            <div key={w} style={{ transform: `scale(${p})` }}>
              <Hand size={68} color={c.text}>
                {w}
                {i < words.length - 1 ? " ·" : ""}
              </Hand>
            </div>
          );
        })}
      </div>
      <div style={rise(l1)}>
        <Serif size={38} color={c.text} italic>
          {s.line ?? "Printable cards, designed on the Isle of Wight"}
        </Serif>
      </div>
      <div style={{ ...rise(l2), display: "flex", flexDirection: "column", alignItems: "center", gap: 18, marginTop: 10 }}>
        <Pill bg={c.accent} color={c.accentText} size={62}>
          elderberrieblue.com
        </Pill>
        <Pill bg="transparent" color={c.text} size={54} style={{ border: `4px solid ${c.accent}` }}>
          or ElderberrieBlue on Etsy
        </Pill>
      </div>
      <div style={rise(l3)}>
        <Serif size={34} color={c.text}>
          Link in our bio
        </Serif>
      </div>
    </Safe>
  );
};

export const SceneView: React.FC<{
  scene: Scene;
  theme: Theme;
  dur: number;
}> = ({ scene, theme, dur }) => {
  const c = THEMES[theme];
  switch (scene.type) {
    case "title":
      return <Title s={scene} c={c} />;
    case "fan":
      return <Fan s={scene} c={c} />;
    case "card":
      return <Spotlight s={scene} c={c} dur={dur} />;
    case "hands":
      return <PhotoScene src={handsSrc(scene.slug)} label={scene.label} note={scene.note} c={c} dur={dur} />;
    case "photo":
      return <PhotoScene src={scene.src} label={scene.label} note={scene.note} c={c} dur={dur} />;
    case "grid":
      return <Grid s={scene} c={c} />;
    case "carousel":
      return <Carousel s={scene} c={c} dur={dur} />;
    case "age":
      return <Age s={scene} c={c} />;
    case "pun":
      return <Pun s={scene} c={c} />;
    case "versus":
      return <Versus s={scene} c={c} />;
    case "print":
      return <Print s={scene} c={c} />;
    case "phone":
      return <Phone s={scene} c={c} />;
    case "step":
      return <Step s={scene} c={c} />;
    case "buy":
      return <Buy s={scene} c={c} />;
    case "end":
      return <End s={scene} c={c} />;
  }
};
