import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return setErr("Enter email");
    setErr("");
    // simulate API
    await new Promise((r) => setTimeout(r, 700));
    setDone(true);
    setTimeout(() => navigate("/reset", { state: { email } }), 1200);
  };

  const s = {
    wrap: { display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", background: "#061446" },
    card: { width: 320, padding: 22, borderRadius: 12, background: "#edf3f4", textAlign: "center" },
    input: { width: "80%", padding: 10, marginBottom: 8,borderRadius: 12 },
    btn: { width: "40%", padding: 10, background: "#08b914", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" },
    err: { color: "red", marginBottom: 8 },
  };

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <h3>Forgot Password</h3>
        {done ? (
          <p style={{ color: "#08b914" }}>Link sent to {email}. Redirecting...</p>
        ) : (
          <form onSubmit={submit}>
            <input style={s.input} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {err && <div style={s.err}>{err}</div>}
            <button style={s.btn} type="submit">Send Reset Link</button>
          </form>
        )}
        <p style={{ marginTop: 10 }}>
          {/*<Link to="/" style={{ color: "#f81414" }}>Back to Sign In</Link>*/}
        </p>
      </div>
    </div>
  );
}
