// src/Components/TicketForm.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import RazorpayPayment from "./RazorpayPayment";

/**
 * TicketForm.jsx
 * - Supports Adults, Children, Senior Citizens as distinct traveler types
 * - Travelers are the source of truth (array of {name,phone,email,type})
 * - Primary contact synced with traveler[0]
 */

export default function TicketForm() {
  const nav = useNavigate();
  const location = useLocation();
  const preData = location.state || {};

  const [form, setForm] = useState({
    attraction: preData.attraction || "",
    category: preData.category || "",
    basePrice: Number(preData.basePrice) || 0,

    // legacy primary contact (synced with traveler 0)
    fullName: "",
    email: "",
    phone: "",

    country: "",
    city: "",
    travelDate: "",
    timeSlot: "",
    notes: "",

    // travelers array: each { name, email, phone, type: 'adult'|'child'|'senior' }
    travelers: [
      {
        name: "",
        email: "",
        phone: "",
        type: "adult",
      },
    ],
  });

  // Pricing multipliers
  const CHILD_MULT = 0.6;
  const SENIOR_MULT = 0.8;

  const base = Number(form.basePrice) || 0;
  const adultsCount = form.travelers.filter((t) => t.type === "adult").length;
  const childrenCount = form.travelers.filter((t) => t.type === "child").length;
  const seniorCount = form.travelers.filter((t) => t.type === "senior").length;
  const adultTotal = base * adultsCount;
  const childTotal = Math.round(base * CHILD_MULT * childrenCount);
  const seniorTotal = Math.round(base * SENIOR_MULT * seniorCount);
  const totalAmount = adultTotal + childTotal + seniorTotal;

  // helpers
  const setField = (k, v) =>
    setForm((p) => {
      const next = { ...p, [k]: v };
      // sync primary traveler with legacy contact if editing legacy fields
      if (k === "fullName" || k === "email" || k === "phone") {
        const t = Array.isArray(next.travelers) ? [...next.travelers] : [];
        if (t.length === 0) t.push({ name: "", email: "", phone: "", type: "adult" });
        if (k === "fullName") t[0].name = v;
        if (k === "email") t[0].email = v;
        if (k === "phone") t[0].phone = v;
        next.travelers = t;
      }
      return next;
    });

  const setTraveler = (index, key, value) =>
    setForm((p) => {
      const t = Array.isArray(p.travelers) ? [...p.travelers] : [];
      while (t.length <= index) t.push({ name: "", email: "", phone: "", type: "adult" });
      t[index] = { ...t[index], [key]: value };
      // sync legacy contact from traveler 0
      const legacy = { fullName: t[0]?.name || "", email: t[0]?.email || "", phone: t[0]?.phone || "" };
      return { ...p, travelers: t, ...legacy };
    });

  const addTravelerOfType = (type = "adult") =>
    setForm((p) => ({ ...p, travelers: [...(p.travelers || []), { name: "", email: "", phone: "", type }] }));

  const removeTraveler = (index) =>
    setForm((p) => {
      const t = Array.isArray(p.travelers) ? [...p.travelers] : [];
      if (t.length <= 1) {
        toast.info("At least one traveler is required.");
        return p;
      }
      t.splice(index, 1);
      const legacy = { fullName: t[0]?.name || "", email: t[0]?.email || "", phone: t[0]?.phone || "" };
      return { ...p, travelers: t, ...legacy };
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.travelDate) {
      toast.error("Please select a travel date.");
      return;
    }
    const t = Array.isArray(form.travelers) ? form.travelers : [];
    if (t.length === 0) {
      toast.error("Please add at least one traveler.");
      return;
    }
    for (let i = 0; i < t.length; i++) {
      if (!t[i].name || !t[i].phone) {
        toast.error(`Please fill name and phone for Traveler ${i + 1}.`);
        return;
      }
    }

    // Proceed to payment
    const paymentComponent = (
      <RazorpayPayment
        amount={totalAmount}
        onSuccess={(response) => {
          // Build a friendly summary list
          const names = t.map((x, i) => `${i + 1}. ${x.name} (${x.type})`).join(" | ");
          toast.success(
            `Booking Confirmed!\nAttraction: ${form.attraction || "Not specified"}\nCategory: ${form.category ||
              "General"}\nDate: ${form.travelDate}\n${adultsCount} Adults, ${childrenCount} Children, ${seniorCount} Seniors\nTotal: ₹${totalAmount}\nTravelers: ${names}`,
            { autoClose: 7000 }
          );

          // TODO: send to server with payment details
          setTimeout(() => nav("/"), 900);
        }}
        onFailure={(error) => {
          toast.error("Payment failed or was cancelled.");
          console.error("Payment error:", error);
        }}
      />
    );

    // For simplicity, we'll render the payment button in a modal or directly
    // Since it's a form, we can trigger the payment here
    // In a real app, you might want to show a modal or redirect
    // For now, we'll call the payment handler directly
    if (window.Razorpay) {
      const options = {
        key: "rzp_test_RhsDC7qptJW7MO",
        amount: totalAmount * 100,
        currency: "INR",
        name: "Tourist Ticket Booking",
        description: "Payment for tourist tickets",
        handler: function (response) {
          console.log("Payment successful:", response);
          const names = t.map((x, i) => `${i + 1}. ${x.name} (${x.type})`).join(" | ");
          toast.success(
            `Booking Confirmed!\nAttraction: ${form.attraction || "Not specified"}\nCategory: ${form.category ||
              "General"}\nDate: ${form.travelDate}\n${adultsCount} Adults, ${childrenCount} Children, ${seniorCount} Seniors\nTotal: ₹${totalAmount}\nTravelers: ${names}`,
            { autoClose: 7000 }
          );
          setTimeout(() => nav("/"), 900);
        },
        prefill: {
          name: form.fullName || t[0]?.name,
          email: form.email || t[0]?.email,
          contact: form.phone || t[0]?.phone,
        },
        theme: {
          color: "#22c55e",
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled.");
          },
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      toast.error("Razorpay SDK not loaded.");
    }
  };

  // styles (kept similar to your previous theme)
  const s = {
    page: {
      minHeight: "100vh",
      padding: 24,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background:
        "url('https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg') center/cover fixed",
      fontFamily: "Poppins, sans-serif",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(15,23,42,0.65)",
      zIndex: 0,
    },
    card: {
      position: "relative",
      zIndex: 1,
      width: "100%",
      maxWidth: 980,
      background: "rgba(255,255,255,0.08)",
      borderRadius: 20,
      padding: 24,
      boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      backdropFilter: "blur(10px)",
      color: "#e5e7eb",
    },
    titleRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10,
      gap: 12,
      flexWrap: "wrap",
    },
    title: { fontSize: 26, fontWeight: 800 },
    chip: {
      padding: "6px 12px",
      borderRadius: 999,
      fontSize: 12,
      background: "rgba(15,23,42,0.7)",
      border: "1px solid rgba(148,163,184,0.8)",
    },
    layout: { display: "grid", gridTemplateColumns: "2fr 1.1fr", gap: 18 },
    sectionTitle: { fontSize: 14, fontWeight: 700, margin: "8px 0 4px", color: "#e5e7eb" },
    input: {
      padding: "8px 10px",
      borderRadius: 10,
      border: "1px solid rgba(148,163,184,0.7)",
      background: "rgba(15,23,42,0.6)",
      color: "#e5e7eb",
      fontSize: 13,
      outline: "none",
    },
    btnRow: { marginTop: 16, display: "flex", gap: 10, justifyContent: "flex-end" },
    primary: {
      padding: "10px 18px",
      borderRadius: 999,
      border: "none",
      cursor: "pointer",
      background:
        "linear-gradient(120deg,#22c55e,#16a34a,#15803d,#22c55e)",
      color: "#ecfdf3",
      fontWeight: 800,
      fontSize: 14,
      boxShadow: "0 14px 32px rgba(21,128,61,0.7)",
    },
    ghost: {
      padding: "9px 14px",
      borderRadius: 999,
      border: "1px solid rgba(148,163,184,0.8)",
      background: "transparent",
      color: "#e5e7eb",
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 13,
    },
    travellerCard: {
      borderRadius: 12,
      padding: 12,
      background: "rgba(255,255,255,0.03)",
      marginBottom: 10,
    },
    smallBtn: {
      padding: "8px 12px",
      borderRadius: 10,
      border: "none",
      cursor: "pointer",
      fontWeight: 800,
      fontSize: 13,
    },
    addAdult: { background: "linear-gradient(90deg,#06b6d4,#3b82f6)", color: "#fff" },
    addChild: { background: "linear-gradient(90deg,#f97316,#fb923c)", color: "#fff" },
    addSenior: { background: "linear-gradient(90deg,#7c3aed,#a78bfa)", color: "#fff" },
    removeBtn: { background: "linear-gradient(90deg,#ef4444,#f97316)", color: "#fff" },
  };

  return (
    <div style={s.page}>
      <div style={s.overlay} />
      <div style={s.card}>
        <div style={s.titleRow}>
          <div>
            <div style={s.title}>🎫 Tourist Ticket Details</div>
            <div style={{ fontSize: 14, color: "#cbd5f5", marginTop: 6 }}>
              Add travelers — choose Adult, Child or Senior. Traveler 1 is primary contact.
            </div>
          </div>

          <div style={s.chip}>
            {form.attraction ? `Booking for: ${form.attraction}` : "Select attraction from previous page"}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={s.layout}>
            {/* LEFT */}
            <div>
              <div style={s.sectionTitle}>Trip Details</div>

              <div style={{ display: "grid", gap: 10, marginBottom: 10 }}>
                <input
                  style={s.input}
                  type="text"
                  value={form.attraction}
                  onChange={(e) => setField("attraction", e.target.value)}
                  placeholder="Attraction / Place"
                />

                <input
                  style={s.input}
                  type="text"
                  value={form.category}
                  onChange={(e) => setField("category", e.target.value)}
                  placeholder="Category (Boat Trip / Waterfall / Temple etc.)"
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input
                    style={s.input}
                    type="date"
                    value={form.travelDate}
                    onChange={(e) => setField("travelDate", e.target.value)}
                    required
                  />

                  <select
                    style={s.input}
                    value={form.timeSlot}
                    onChange={(e) => setField("timeSlot", e.target.value)}
                  >
                    <option value="">Select time slot</option>
                    <option>Morning (6 AM - 10 AM)</option>
                    <option>Forenoon (10 AM - 1 PM)</option>
                    <option>Afternoon (1 PM - 4 PM)</option>
                    <option>Evening (4 PM - 7 PM)</option>
                  </select>
                </div>

                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div style={{ fontWeight: 800 }}>Counts:</div>
                    <div style={{ padding: "6px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)" }}>
                      Adults: {adultsCount}
                    </div>
                    <div style={{ padding: "6px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)" }}>
                      Children: {childrenCount}
                    </div>
                    <div style={{ padding: "6px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)" }}>
                      Seniors: {seniorCount}
                    </div>
                  </div>

                  <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <button
                      type="button"
                      onClick={() => addTravelerOfType("adult")}
                      style={{ ...s.smallBtn, ...s.addAdult }}
                      title="Add an adult"
                    >
                      + Adult
                    </button>

                    <button
                      type="button"
                      onClick={() => addTravelerOfType("child")}
                      style={{ ...s.smallBtn, ...s.addChild }}
                      title="Add a child"
                    >
                      + Child
                    </button>

                    <button
                      type="button"
                      onClick={() => addTravelerOfType("senior")}
                      style={{ ...s.smallBtn, ...s.addSenior }}
                      title="Add a senior"
                    >
                      + Senior
                    </button>
                  </div>
                </div>
              </div>

              <div style={s.sectionTitle}>Traveler(s) Info</div>

              {Array.isArray(form.travelers) &&
                form.travelers.map((trav, idx) => (
                  <div key={idx} style={s.travellerCard}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <div style={{ fontWeight: 800 }}>Traveler {idx + 1} — <small style={{ textTransform: "capitalize", opacity: 0.9 }}>{trav.type}</small></div>
                      <div style={{ display: "flex", gap: 8 }}>
                        {form.travelers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTraveler(idx)}
                            style={{ ...s.smallBtn, ...s.removeBtn }}
                            title={`Remove traveler ${idx + 1}`}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ color: "#cbd5f5", fontSize: 13, marginBottom: 6 }}>Name *</label>
                        <input
                          style={s.input}
                          type="text"
                          value={trav.name}
                          onChange={(e) => setTraveler(idx, "name", e.target.value)}
                          placeholder={`Traveler ${idx + 1} name`}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ color: "#cbd5f5", fontSize: 13, marginBottom: 6 }}>Phone *</label>
                        <input
                          style={s.input}
                          type="tel"
                          value={trav.phone}
                          onChange={(e) => setTraveler(idx, "phone", e.target.value)}
                          placeholder="Phone number"
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ color: "#cbd5f5", fontSize: 13, marginBottom: 6 }}>Email</label>
                        <input
                          style={s.input}
                          type="email"
                          value={trav.email}
                          onChange={(e) => setTraveler(idx, "email", e.target.value)}
                          placeholder="Email (optional)"
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ color: "#cbd5f5", fontSize: 13, marginBottom: 6 }}>Type</label>
                        <select
                          style={s.input}
                          value={trav.type}
                          onChange={(e) => setTraveler(idx, "type", e.target.value)}
                        >
                          <option value="adult">Adult</option>
                          <option value="child">Child</option>
                          <option value="senior">Senior</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}

              <div style={{ marginTop: 12 }}>
                <div style={s.sectionTitle}>Primary Contact (synced with Traveler 1)</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input
                    style={s.input}
                    value={form.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    placeholder="Full name"
                  />
                  <input
                    style={s.input}
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="Email"
                  />
                  <input
                    style={s.input}
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    placeholder="Phone"
                  />
                  <input
                    style={s.input}
                    value={form.country}
                    onChange={(e) => setField("country", e.target.value)}
                    placeholder="Country"
                  />
                  <input
                    style={s.input}
                    value={form.city}
                    onChange={(e) => setField("city", e.target.value)}
                    placeholder="City"
                  />
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <div style={s.sectionTitle}>Special Requests</div>
                <textarea
                  style={{ ...s.input, minHeight: 80, marginTop: 8 }}
                  value={form.notes}
                  onChange={(e) => setField("notes", e.target.value)}
                  placeholder="Any dietary needs, mobility assistance, or group notes..."
                />
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <div style={s.sectionTitle}>Booking Summary</div>
              <div style={{ background: "rgba(15,23,42,0.85)", padding: 14, borderRadius: 12, color: "#e5e7eb" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span>Base Ticket Price</span>
                  <span>{base > 0 ? `₹${base} / adult` : "Not specified"}</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span>Adults ({adultsCount})</span>
                  <span>₹{adultTotal}</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span>Children ({childrenCount}) — {Math.round(CHILD_MULT * 100)}%</span>
                  <span>₹{childTotal}</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span>Seniors ({seniorCount}) — {Math.round(SENIOR_MULT * 100)}%</span>
                  <span>₹{seniorTotal}</span>
                </div>

                <div style={{ borderTop: "1px dashed rgba(148,163,184,0.6)", marginTop: 8, paddingTop: 8, fontWeight: 800, color: "#facc15", display: "flex", justifyContent: "space-between" }}>
                  <span>Total Payable</span>
                  <span>₹{totalAmount || 0}</span>
                </div>

                <div style={{ marginTop: 10, fontSize: 12, color: "#9ca3af" }}>
                  * Approximate. Final fare may change depending on operator, season & taxes.
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <div style={s.sectionTitle}>Payment (Info)</div>
                <div style={{ background: "rgba(15,23,42,0.85)", padding: 12, borderRadius: 12, color: "#e5e7eb" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Mode</span>
                    <span>Pay at counter / Online link</span>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12, color: "#9ca3af" }}>
                    Integration (Razorpay/PhonePe) can be added later.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={s.btnRow}>
            <button type="button" style={s.ghost} onClick={() => nav(-1)}>
              ← Back
            </button>
            <button type="submit" className="book-submit" style={s.primary}>
              ✅ Submit Ticket Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
