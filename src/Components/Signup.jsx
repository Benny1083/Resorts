import React, { useState } from "react";
import { Link } from "react-router-dom";

// 100% inline styles: no Tailwind, no external CSS
function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ---------- Toasts (inline, no external CSS) ----------
  const [toasts, setToasts] = useState([]);
  const TOAST_DURATION = 3000;

  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [{ id, message, type }, ...t]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, TOAST_DURATION);
  };

  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  // ---------- form handlers ----------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      showToast("Please fill in all fields.", "error");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      showToast("Passwords do not match.", "error");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // fake API
    setLoading(false);

    showToast(`Account created for ${form.username}`, "success");
    // proceed with navigation or further steps here
  };

  // -------- styles -------- (same as Login for consistency)
  const wrap = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#061446ff",
    color: "#12032fff",
    position: "relative",
    overflow: "hidden",
  };

  const bgGlow = {
    position: "absolute",
    inset: 0,
    background: "radial-gradient(ellipse at bottom, rgba(0, 200, 255, 0.2), transparent 60%)",
    pointerEvents: "none",
  };

  const card = {
    width: "300px",
    maxWidth: 430,
    background: "rgba(237, 243, 244, 1)",
    border: "1px solid rgba(3, 29, 29, 1)",
    borderRadius: 18,
    padding: 28,
    boxShadow: "0 0 40px rgba(34, 211, 238, 0.71)",
    backdropFilter: "blur(8px)",
    position: "relative",
    zIndex: 1,
  };

  const title = {
    textAlign: "center",
    fontSize: 28,
    fontWeight: 800,
    marginBottom: 18,
  };

  const label = {
    display: "block",
    marginBottom: 6,
    fontSize: 13,
    color: "rgba(12, 1, 31, 0.98)",
  };

  const inputWrap = {
    position: "relative",
    marginBottom: 16,
  };

  const icon = {
    position: "absolute",
    height: 18,
    width: 18,
    left: 12,
    top: "60%",
    transform: "translateY(-50%)",
    opacity: 0.75,
    pointerEvents: "none",
  };

  const input = {
    width: "250px",
    height: 44,
    padding: "0 12px 0 38px",
    borderRadius: 12,
    border: "2px solid rgba(7, 7, 7, 0.35)",
    background: "rgba(255,255,255,0.06)",
    color: "#0b0115ff",
    outline: "none",
    boxShadow: "inset 0 0 0 9999px rgba(255,255,255,0.02)",
  };

  const errorText = { color: "#fca5a5", fontSize: 13, marginTop: 2 };

  const button = {
    width: "300px",
    height: 46,
    marginTop: 8,
    border: 0,
    borderRadius: 14,
    fontSize: 16,
    fontWeight: 700,
    background: "#08b914ff",
    color: "#051923",
    cursor: "pointer",
    boxShadow: "0 0 30px rgba(34,211,238,0.35)",
  };

  const sub = { textAlign: "center", fontSize: 14, color: "rgba(4, 1, 17, 1)", marginTop: 10 };

  const link = { color: "#f81414ff", textDecoration: "none" };

  // simple decorative beams
  const beam = (left) => ({
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 2,
    left,
    background: "rgba(31, 6, 114, 0.6)",
    boxShadow: "0 0 24px rgba(34,211,238,.8), 0 0 64px rgba(34,211,238,.4)",
    pointerEvents: "none",
  });

  // ---------- toast container style ----------
  const toastContainer = {
    position: "fixed",
    top: 20,
    right: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    zIndex: 99999,
    maxWidth: 320,
    pointerEvents: "none",
  };

  const toastBase = {
    pointerEvents: "auto",
    padding: "10px 14px",
    borderRadius: 10,
    boxShadow: "0 6px 20px rgba(2, 6, 23, 0.4)",
    color: "#fff",
    fontSize: 14,
    maxWidth: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  };

  const typeStyles = {
    success: { background: "linear-gradient(90deg,#16a34a,#059669)" },
    error: { background: "linear-gradient(90deg,#ef4444,#dc2626)" },
    info: { background: "linear-gradient(90deg,#0ea5e9,#0369a1)" },
    warn: { background: "linear-gradient(90deg,#f59e0b,#d97706)" },
  };

  return (
    <div style={wrap}>
      <div style={bgGlow} />
      <div style={beam("12%")} />
      <div style={beam("24%")} />
      <div style={beam("36%")} />
      <div style={beam("60%")} />
      <div style={beam("78%")} />

      {/* Toasts render here */}
      <div style={toastContainer} aria-live="polite" aria-atomic="true">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            style={{ ...toastBase, ...typeStyles[t.type] }}
            onClick={() => removeToast(t.id)}
            title="Click to dismiss"
          >
            <div style={{ flex: 1 }}>{t.message}</div>
            <div style={{ marginLeft: 8, fontWeight: 700, opacity: 0.9 }}>✕</div>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={title}>Sign Up</div>
        <form onSubmit={handleSubmit}>
          <div style={inputWrap}>
            <label htmlFor="username" style={label}>Username</label>
            <svg style={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            <input id="username" name="username" placeholder="Enter username" value={form.username} onChange={handleChange} style={input} />
          </div>

          <div style={inputWrap}>
            <label htmlFor="email" style={label}>Email</label>
            <svg style={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            <input id="email" type="email" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} style={input} />
          </div>

          <div style={inputWrap}>
            <label htmlFor="password" style={label}>Password</label>
            <svg style={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            <input id="password" type="password" name="password" placeholder="Enter password" value={form.password} onChange={handleChange} style={input} />
          </div>

          <div style={inputWrap}>
            <label htmlFor="confirmPassword" style={label}>Confirm Password</label>
            <svg style={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            <input id="confirmPassword" type="password" name="confirmPassword" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} style={input} />
          </div>

          {error && <div style={errorText}>{error}</div>}

          <button type="submit" style={button} disabled={loading}>{loading ? "Signing up…" : "Sign Up"}</button>

          <div style={sub}>
            Already have an account? <Link to="/signin" style={link}>Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
