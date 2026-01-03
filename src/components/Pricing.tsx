import React from "react";
import { PriceCard } from "./PriceCard";

type Plan = {
  name: string;
  price: string;
  points: string[];
  highlighted?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "¥0",
    points: ["無料体験レッスン（45分）", "レベルチェック", "学習プラン提案"],
  },
  {
    name: "Standard",
    price: "¥12,000 / 月",
    points: ["週1回マンツーマン", "実践会話トレーニング", "学習フィードバック"],
    highlighted: true,
  },
  {
    name: "Intensive",
    price: "¥22,000 / 月",
    points: ["週2回マンツーマン", "発音・表現矯正", "個別最適化カリキュラム"],
  },
];

export function Pricing() {
  return (
    <section style={styles.section} id="pricing">
      <div style={styles.container}>
        <h2 style={styles.heading}>料金プラン</h2>
        <p style={styles.subheading}>
          あなたの目的・レベルに合わせて選べる、シンプルな料金体系です。
        </p>

        <div style={styles.grid} className="grid-3">
          {PLANS.map((p) => (
            <PriceCard
              key={p.name}
              name={p.name}
              price={p.price}
              points={p.points}
              highlighted={p.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    background: "#0b1020",
    padding: "64px 0 80px",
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
    margin: "10px 0 32px",
    color: "rgba(255,255,255,0.7)",
    lineHeight: 1.7,
    maxWidth: 680,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24,
  },
};
