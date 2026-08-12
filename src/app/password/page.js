
"use client"; // Required for state and click handlers

import { useState } from "react";

export default function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: "320px" }}>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        style={{
          width: "100%",
          padding: "10px 40px 10px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px"
        }}
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        style={{
          position: "absolute",
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "12px",
          color: "#555"
        }}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}
