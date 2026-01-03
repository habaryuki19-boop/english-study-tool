type PriceCardProps = {
  name: string;
  price: string;
  points: string[];
  highlighted?: boolean;
};

export function PriceCard({ name, price, points, highlighted }: PriceCardProps) {
  return (
    <div style={{ ...styles.card, ...(highlighted ? styles.highlighted : {}) }}>
      <p style={styles.planName}>{name}</p>
      <p style={styles.price}>{price}</p>

      <ul style={styles.list}>
        {points.map((p) => (
          <li key={p} style={styles.listItem}>
            {p}
          </li>
        ))}
      </ul>

      <a href="#contact" style={highlighted ? styles.primaryBtn : styles.secondaryBtn}>
        {highlighted ? "無料体験を申し込む" : "相談する"}
      </a>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: "20px",
    borderRadius: 18,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  highlighted: {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.22)",
    boxShadow: "0 0 0 1px rgba(255,255,255,0.10) inset",
  },
  planName: {
    margin: 0,
    fontSize: 14,
    letterSpacing: 0.4,
    color: "rgba(255,255,255,0.75)",
  },
  price: {
    margin: 0,
    fontSize: 28,
    fontWeight: 900,
  },
  list: {
    margin: 0,
    paddingLeft: 18,
    color: "rgba(255,255,255,0.78)",
    lineHeight: 1.8,
    fontSize: 14,
  },
  listItem: {},
  primaryBtn: {
    display: "inline-block",
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 12,
    background: "white",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 900,
    textAlign: "center",
  },
  secondaryBtn: {
    display: "inline-block",
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 12,
    background: "transparent",
    color: "white",
    textDecoration: "none",
    border: "1px solid rgba(255,255,255,0.35)",
    fontWeight: 900,
    textAlign: "center",
  },
};
