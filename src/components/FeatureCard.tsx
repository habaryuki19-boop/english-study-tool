type FeatureCardProps = {
  title: string;
  desc: string;
};

export function FeatureCard({ title, desc }: FeatureCardProps) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.desc}>{desc}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: "18px 18px",
    borderRadius: 18,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
  },
  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 800,
    color: "white",
  },
  desc: {
    margin: "10px 0 0",
    fontSize: 14,
    lineHeight: 1.7,
    color: "rgba(255,255,255,0.75)",
  },
};
