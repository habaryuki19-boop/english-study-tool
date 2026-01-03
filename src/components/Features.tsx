import { FeatureCard } from "./FeatureCard";

const FEATURES = [
  {
    title: "マンツーマンで最短成長",
    desc: "あなたの課題に合わせて、会話量を最大化。弱点をその場で修正します。",
  },
  {
    title: "実践重視のレッスン設計",
    desc: "ロールプレイ中心で「使えるフレーズ」を体に染み込ませます。",
  },
  {
    title: "柔軟なスケジュール",
    desc: "週1〜OK。忙しい時期は回数調整も可能で、続けやすい設計です。",
  },
] as const;

export function Features() {
  return (
    <section id="features" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>選ばれる3つの理由</h2>
        <p style={styles.subheading}>
          未経験からでも「話せる」を作るための、再現性ある仕組み。
        </p>

        <div style={styles.grid} className="grid-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} title={f.title} desc={f.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    background: "#0b1020",
    padding: "64px 0",
  },
  container: {
    maxWidth: 980,
    margin: "0 auto",
    padding: "0 24px",
  },
  heading: {
    margin: 0,
    color: "white",
    fontSize: 28,
    letterSpacing: 0.2,
  },
  subheading: {
    margin: "10px 0 0",
    color: "rgba(255,255,255,0.70)",
    lineHeight: 1.7,
    maxWidth: 640,
  },
  grid: {
    marginTop: 24,
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 12,
  },
};
