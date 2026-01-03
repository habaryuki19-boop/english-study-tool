export function Hero() {
  return (
    <section id="top" style={styles.section}>
      <div style={styles.container} className="hero-pad">
        <p style={styles.badge}>Free Trial Available</p>

        <h1 style={styles.title} className="hero-title">
          本気で話せる英語を、最短で。
        </h1>

        <p style={styles.subtitle}>
          マンツーマン × 実践重視で、あなたの「話せる」を作ります。
          まずは無料体験レッスンから。
        </p>

        <div style={styles.actions} className="stack">
          <a href="#contact" style={styles.primaryBtn}>
            無料体験を申し込む
          </a>
          <a href="#pricing" style={styles.secondaryBtn}>
            料金を見る
          </a>
        </div>

        <div style={styles.stats}>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>98%</p>
            <p style={styles.statLabel}>満足度</p>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statNumber}>週1〜</p>
            <p style={styles.statLabel}>柔軟な受講</p>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statNumber}>45分</p>
            <p style={styles.statLabel}>無料体験</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0f172a 0%, #111827 50%, #0b1020 100%)",
    color: "white",
  },
  container: {
    width: "100%",
    maxWidth: 980,
    margin: "0 auto",
    padding: "72px 24px",
  },
  badge: {
    display: "inline-block",
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    fontSize: 14,
    letterSpacing: 0.4,
  },
  title: {
    marginTop: 18,
    marginBottom: 12,
    fontSize: 44,
    lineHeight: 1.15,
  },
  subtitle: {
    marginTop: 0,
    maxWidth: 640,
    fontSize: 18,
    lineHeight: 1.7,
    color: "rgba(255,255,255,0.78)",
  },
  actions: {
    display: "flex",
    gap: 12,
    marginTop: 24,
    flexWrap: "wrap",
  },
  primaryBtn: {
    display: "inline-block",
    padding: "12px 16px",
    borderRadius: 12,
    background: "white",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 700,
  },
  secondaryBtn: {
    display: "inline-block",
    padding: "12px 16px",
    borderRadius: 12,
    background: "transparent",
    color: "white",
    textDecoration: "none",
    border: "1px solid rgba(255,255,255,0.35)",
    fontWeight: 700,
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 12,
    marginTop: 36,
  },
  statCard: {
    padding: "14px 16px",
    borderRadius: 16,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
  },
  statNumber: {
    margin: 0,
    fontSize: 20,
    fontWeight: 800,
  },
  statLabel: {
    margin: "6px 0 0",
    fontSize: 13,
    color: "rgba(255,255,255,0.70)",
  },
};

