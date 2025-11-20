import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";

export default function ResetPassword() {
  const loc = useLocation();
  const email = loc.state?.email || "";
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!p1 || !p2) return setErr("Fill all fields");
    if (p1 !== p2) return setErr("Passwords do not match");
    setErr("");
    await new Promise((r) => setTimeout(r, 700)); // fake API
    setDone(true);
    setTimeout(() => navigate("/Signin"), 1200); // go back to forgot (as you requested)
  };

  const s = {
    wrap: { display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", background: "#061446" },
    card: { width: 320, padding: 22, borderRadius: 12, background: "#edf3f4", textAlign: "center" },
    input: { width: "80%", padding: 10, marginBottom: 8,borderRadius:12 },
    btn: { width: "40%", padding: 10, background: "#08b914", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" },
    err: { color: "red", marginBottom: 8 },
  };

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <h3>Reset Password</h3>
        {email && <div style={{ fontSize: 13, marginBottom: 8 }}>Resetting for: <b>{email}</b></div>}
        {done ? (
          <p style={{ color: "#08b914" }}>Password reset! Redirecting...</p>
        ) : (
          <form onSubmit={submit}>
            <input style={s.input} type="password" placeholder="New password" value={p1} onChange={(e) => setP1(e.target.value)} />
            <input style={s.input} type="password" placeholder="Confirm password" value={p2} onChange={(e) => setP2(e.target.value)} />
            {err && <div style={s.err}>{err}</div>}
            <button style={s.btn} type="submit">Reset</button>
          </form>
        )}
        <p style={{ marginTop: 10 }}>
         { /*<Link to="/forgot" style={{ color: "#f81414" }}>Back to Forgot</Link>*/}
        </p>
      </div>
    </div>
  );
}
