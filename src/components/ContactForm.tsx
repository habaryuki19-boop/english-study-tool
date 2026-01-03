import { useMemo, useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>(
    {}
  );

  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) next.name = "お名前を入力してください";
    if (!form.email.trim()) next.email = "メールアドレスを入力してください";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      next.email = "メールアドレスの形式が正しくありません";
    if (!form.message.trim()) next.message = "内容を入力してください";
    if (form.message.trim().length > 500) next.message = "500文字以内で入力してください";

    return next;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function markTouched<K extends keyof FormState>(key: K) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (!isValid) return;

    // 実案件ではここでAPI送信（fetch）やフォームサービスに送る
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="contact" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.successCard}>
            <h2 style={styles.heading}>送信ありがとうございます！</h2>
            <p style={styles.subheading}>
              内容を確認のうえ、24時間以内を目安にご連絡します。
            </p>

            <button
              style={styles.resetBtn}
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", email: "", message: "" });
                setTouched({});
              }}
            >
              もう一度送る
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>お問い合わせ</h2>
        <p style={styles.subheading}>
          無料体験のご希望やご相談内容を送ってください（ポートフォリオ用フォーム）。
        </p>

        <form style={styles.form} onSubmit={onSubmit} noValidate>
          <div style={styles.field}>
            <label style={styles.label}>お名前</label>
            <input
              style={styles.input}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => markTouched("name")}
              placeholder="例：山田 太郎"
            />
            {touched.name && errors.name && <p style={styles.error}>{errors.name}</p>}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>メールアドレス</label>
            <input
              style={styles.input}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => markTouched("email")}
              placeholder="example@gmail.com"
              inputMode="email"
            />
            {touched.email && errors.email && <p style={styles.error}>{errors.email}</p>}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>内容（500文字以内）</label>
            <textarea
              style={{ ...styles.input, ...styles.textarea }}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() => markTouched("message")}
              placeholder="例：来週の無料体験を希望します。英会話初心者です。"
            />
            <div style={styles.metaRow}>
              <p style={styles.counter}>{form.message.length}/500</p>
            </div>
            {touched.message && errors.message && (
              <p style={styles.error}>{errors.message}</p>
            )}
          </div>

          <button style={isValid ? styles.submitBtn : styles.submitBtnDisabled} type="submit">
            送信する
          </button>

          <p style={styles.disclaimer}>
            ※ これはポートフォリオ用のデモです（実案件ではAPI送信やフォームサービス連携を実装）。
          </p>
        </form>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    background: "#0b1020",
    padding: "72px 0 96px",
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
    maxWidth: 720,
  },
  form: {
    marginTop: 22,
    padding: 18,
    borderRadius: 18,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginBottom: 14,
  },
  label: {
    color: "rgba(255,255,255,0.80)",
    fontSize: 13,
    fontWeight: 700,
  },
  input: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(15, 23, 42, 0.55)",
    color: "white",
    outline: "none",
  },
  textarea: {
    minHeight: 120,
    resize: "vertical",
  },
  metaRow: {
    display: "flex",
    justifyContent: "flex-end",
  },
  counter: {
    margin: 0,
    fontSize: 12,
    color: "rgba(255,255,255,0.55)",
  },
  error: {
    margin: 0,
    fontSize: 12,
    color: "rgba(248, 113, 113, 0.95)",
  },
  submitBtn: {
    width: "100%",
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 12,
    background: "white",
    color: "#0f172a",
    border: "none",
    fontWeight: 900,
    cursor: "pointer",
  },
  submitBtnDisabled: {
    width: "100%",
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 12,
    background: "rgba(255,255,255,0.35)",
    color: "rgba(15,23,42,0.8)",
    border: "none",
    fontWeight: 900,
    cursor: "not-allowed",
  },
  disclaimer: {
    margin: "12px 0 0",
    fontSize: 12,
    color: "rgba(255,255,255,0.55)",
    lineHeight: 1.6,
  },
  successCard: {
    padding: 20,
    borderRadius: 18,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
  },
  resetBtn: {
    marginTop: 14,
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.30)",
    background: "transparent",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
  },
};
