import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/profile");
  };

  return (
    <div
      style={{
        width: "375px",
        height: "812px",
        background: "#F7F8F9",
        margin: "auto",
        padding: "30px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          color: "#1D2226",
        }}
      >
        Signin to your
        <br />
        PopX account
      </h1>

      <p
        style={{
          color: "#6C757D",
          marginBottom: "25px",
        }}
      >
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit.
      </p>

      <input
        placeholder="Enter email address"
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <input
        type="password"
        placeholder="Enter password"
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          height: "46px",
          background: "#CBCBCB",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;