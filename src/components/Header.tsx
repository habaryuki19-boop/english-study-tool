export function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <a href="#top" style={styles.logo}>
          SakuraSpeak
        </a>

        <nav style={styles.nav} className="hide-mobile">
          <a href="#features" style={styles.link}>
            特徴
          </a>
          <a href="#pricing" style={styles.link}>
            料金
          </a>
          <a href="#contact" style={styles.link}>
            お問い合わせ
          </a>
        </nav>

        <a href="#contact" style={styles.cta}>
          無料体験
        </a>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backdropFilter: "blur(10px)",
    background: "rgba(15, 23, 42, 0.55)",
    borderBottom: "1px solid rgba(255,255,255,0.10)",
  },
  inner: {
    maxWidth: 980,
    margin: "0 auto",
    padding: "14px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  logo: {
    color: "white",
    textDecoration: "none",
    fontWeight: 800,
    letterSpacing: 0.3,
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  link: {
    color: "rgba(255,255,255,0.75)",
    textDecoration: "none",
    fontSize: 14,
  },
  cta: {
    color: "#0f172a",
    background: "white",
    textDecoration: "none",
    padding: "10px 12px",
    borderRadius: 12,
    fontWeight: 800,
    fontSize: 14,
  },
};
