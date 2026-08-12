import PasswordInput from "src/app/password/password-input"; // Adjust path as needed

export default function Page() {
  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Login to Your Account</h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>Please enter your credentials below.</p>
      
      <form style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Email</label>
          <input type="email" style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", width: "100%", maxWidth: "320px" }} />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Password</label>
          <PasswordInput />
        </div>

        <button type="submit" style={{ maxWidth: "320px", padding: "10px", background: "#0070f3", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>
          Sign In
        </button>
      </form>
    </main>
  );
}