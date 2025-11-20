import React from "react";

const RazorpayPayment = ({ amount, onSuccess, onFailure }) => {
  const handlePayment = () => {
    if (!window.Razorpay) {
      onFailure("Razorpay SDK not loaded.");
      return;
    }

    const options = {
      key: "rzp_test_RhsDC7qptJW7MO", // Test key
      amount: amount * 100, // Amount in paise
      currency: "INR",
      name: "Tourist Ticket Booking",
      description: "Payment for tourist tickets",
      handler: function (response) {
        onSuccess(response);
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: "#22c55e",
      },
      modal: {
        ondismiss: function () {
          onFailure("Payment cancelled.");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button onClick={handlePayment} style={{ padding: "10px 20px", background: "#22c55e", color: "#fff", border: "none", borderRadius: "5px" }}>
      Pay ₹{amount}
    </button>
  );
};

export default RazorpayPayment;
