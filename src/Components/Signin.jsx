// src/Components/Signin.jsx
import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);
  const TOAST_DURATION = 3500;

  // helper: add toast
  const showToast = (message, type = "info") => {
    const id = ++toastIdRef.current;
    setToasts((t) => [{ id, message, type }, ...t]);
    // auto remove
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, TOAST_DURATION);
  };

  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  // password rule: min 6 and at least one special char
  const hasSpecialChar = (pw) => /[!@#$%^&*()_\-+=[\]{};:'"\\|,<.>/?~`]/.test(pw);
  const validateForm = ({ username, password }) => {
    if (!username.trim()) return { ok: false, message: "Enter a username." };
    if (!password) return { ok: false, message: "Enter a password." };
    if (password.length < 6) return { ok: false, message: "Password must be at least 6 characters." };
    if (!hasSpecialChar(password)) return { ok: false, message: "Password must include at least one special character (e.g. @ or !)." };
    return { ok: true };
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validateForm(form);
    if (!v.ok) {
      showToast(v.message, "error");
      return;
    }

    try {
      setLoading(true);
      // short fake delay to show loading UX
      await new Promise((r) => setTimeout(r, 700));

      // success toast
      showToast(`Welcome, ${form.username}! Redirecting…`, "success");

      // navigate to attractions after a small friendly pause (toast visible)
      setTimeout(() => {
        setLoading(false);
        navigate("/attractions");
      }, 600);
    } catch (err) {
      setLoading(false);
      showToast("Something went wrong. Try again.", "error");
    }
  };

  // ---- styles -------------------------------------------------------
  const wrap = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // Cybersecurity background + dark overlay
    background: `
      linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)),
      url("https://images.wallpapersden.com/image/download/cybersecurity-core_bmdrZ2mUmZqaraWkpJRmbmdsrWZlbWU.jpg")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    filter: "brightness(1) contrast(1.05)",
    position: "relative",
    overflow: "hidden",
    color: "#e6f7ff",
    fontFamily: "Poppins, Inter, system-ui, -apple-system, sans-serif",
    padding: 20,
  };

  const neonBlob = (props) => ({
    position: "absolute",
    width: props.w,
    height: props.h,
    borderRadius: "50%",
    background: props.bg,
    filter: "blur(" + (props.blur || 80) + "px)",
    top: props.top,
    left: props.left,
    right: props.right,
    bottom: props.bottom,
    zIndex: 0,
    opacity: props.opacity ?? 0.28,
    transform: props.transform ?? "none",
  });

  const card = {
    width: 360,
    maxWidth: "94%",
    background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
    borderRadius: 16,
    padding: 22,
    boxShadow: "0 12px 40px rgba(2,6,23,0.6)",
    border: "1px solid rgba(255,255,255,0.04)",
    position: "relative",
    zIndex: 2, // above neon blobs
  };

  const title = { textAlign: "center", fontSize: 26, fontWeight: 900, margin: "0 0 10px", letterSpacing: 0.2 };
  const subtitle = { textAlign: "center", margin: "0 0 18px", color: "rgba(230,247,255,0.8)", fontSize: 14 };

  const input = {
    width: "100%",
    height: 46,
    padding: "0 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.02)",
    color: "#e6f7ff",
    outline: "none",
    marginBottom: 12,
    fontSize: 15,
  };

  const checkboxWrap = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12 };
  const primaryBtn = {
    width: "100%",
    height: 48,
    borderRadius: 14,
    border: "none",
    background: loading ? "linear-gradient(90deg,#94a3b8,#64748b)" : "linear-gradient(90deg,#06b6d4,#3b82f6)",
    color: "#fff",
    fontWeight: 800,
    fontSize: 16,
    cursor: loading ? "default" : "pointer",
    boxShadow: loading ? "none" : "0 10px 30px rgba(59,130,246,0.18)",
  };

  const smallLink = { color: "#9be7ff", textDecoration: "none", fontWeight: 700 };

  // toast styles (rendered inline below)
  const toastContainer = {
    position: "fixed",
    top: 20,
    right: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    zIndex: 99999,
    maxWidth: 360,
  };

  const toastBase = {
    padding: "10px 14px",
    borderRadius: 12,
    color: "#fff",
    boxShadow: "0 8px 30px rgba(2,6,23,0.5)",
    display: "flex",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    minWidth: 220,
    maxWidth: 360,
    cursor: "pointer",
    fontWeight: 800,
  };

  const iconFor = (type) => {
    if (type === "success") return "✔";
    if (type === "error") return "✖";
    if (type === "warn") return "⚠";
    return "ℹ";
  };

  const bgFor = (type) => {
    if (type === "success") return "linear-gradient(90deg,#10b981,#059669)";
    if (type === "error") return "linear-gradient(90deg,#ef4444,#dc2626)";
    if (type === "warn") return "linear-gradient(90deg,#f59e0b,#fb923c)";
    return "linear-gradient(90deg,#06b6d4,#3b82f6)";
  };

  return (
    <div style={wrap}>
      {/* neon background blobs (behind card) */}
      <div style={neonBlob({ w: 220, h: 220, top: "10%", left: "8%", bg: "rgba(56,189,248,0.22)", blur: 110, opacity: 0.28 })} />
      <div style={neonBlob({ w: 260, h: 260, bottom: "6%", right: "10%", bg: "rgba(99,102,241,0.22)", blur: 140, opacity: 0.26 })} />
      <div style={neonBlob({ w: 160, h: 160, top: "18%", right: "22%", bg: "rgba(16,185,129,0.16)", blur: 90, opacity: 0.2 })} />

      {/* toasts */}
      <div style={toastContainer} aria-live="polite" aria-atomic="true">
        {toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => removeToast(t.id)}
            role="status"
            title="Click to dismiss"
            style={{
              ...toastBase,
              background: bgFor(t.type),
              transform: "translateY(0)",
              transition: "transform .18s ease, opacity .18s ease",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 18, opacity: 0.95 }}>{iconFor(t.type)}</div>
              <div style={{ fontSize: 14, lineHeight: 1.2 }}>{t.message}</div>
            </div>

            <div style={{ opacity: 0.95 }}>✕</div>
          </div>
        ))}
      </div>

      {/* login card */}
      <div style={card}>
        <div style={title}>Sign in</div>
        <div style={subtitle}>Welcome back — enter username & password (include a special character like @)</div>

        <form onSubmit={handleSubmit}>
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            style={input}
            autoComplete="username"
            aria-label="username"
          />

          <input
            name="password"
            type="password"
            placeholder="Password (e.g. P@ssw0rd)"
            value={form.password}
            onChange={handleChange}
            style={input}
            autoComplete="current-password"
            aria-label="password"
          />

          <div style={checkboxWrap}>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                aria-label="remember me"
              />
              <span style={{ color: "#cfeefe", fontWeight: 700 }}>Remember me</span>
            </label>

            <Link to="/forgot" style={smallLink}>
              Forgot password?
            </Link>
          </div>

          <button type="submit" style={primaryBtn} disabled={loading}>
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>

        <div style={{ marginTop: 12, textAlign: "center", fontSize: 14 }}>
          Don’t have an account?{" "}
          <Link to="/signup" style={{ color: "#ffd9a8", fontWeight: 800 }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
