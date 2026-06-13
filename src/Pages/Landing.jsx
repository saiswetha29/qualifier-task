import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "375px",
        height: "812px",
        background: "#F7F8F9",
        margin: "auto",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <div style={{ width: "100%", padding: "25px" }}>
        <h1
          style={{
            fontSize: "28px",
            color: "#1D2226",
          }}
        >
          Welcome to PopX
        </h1>

        <p
          style={{
            color: "#6C757D",
            marginBottom: "20px",
          }}
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <button
          onClick={() => navigate("/signup")}
          style={{
            width: "100%",
            height: "46px",
            background: "#6C25FF",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{
            width: "100%",
            height: "46px",
            marginTop: "10px",
            background: "#CEBAFB",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;