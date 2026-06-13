// function Signup() {
//   return (
//     <div
//       style={{
//         width: "375px",
//         height: "812px",
//         background: "#F7F8F9",
//         margin: "auto",
//         padding: "20px",
//         boxSizing: "border-box",
//       }}
//     >
//       <h1
//         style={{
//           fontSize: "30px",
//           fontWeight: "700",
//           color: "#1D2226",
//           marginBottom: "25px",
//         }}
//       >
//         Create your
//         <br />
//         PopX account
//       </h1>

//       <input placeholder="Full Name*" style={inputStyle} />
//       <input placeholder="Phone number*" style={inputStyle} />
//       <input placeholder="Email address*" style={inputStyle} />
//       <input placeholder="Password*" style={inputStyle} />
//       <input placeholder="Company name" style={inputStyle} />

//       <p
//         style={{
//           marginTop: "15px",
//           color: "#1D2226",
//           fontSize: "14px",
//         }}
//       >
//         Are you an Agency?*
//       </p>

//       <div style={{ marginTop: "10px" }}>
//         <label style={{ marginRight: "20px" }}>
//           <input type="radio" name="agency" defaultChecked /> Yes
//         </label>

//         <label>
//           <input type="radio" name="agency" /> No
//         </label>
//       </div>

//       <button
//         style={{
//           width: "100%",
//           height: "46px",
//           background: "#6C25FF",
//           color: "#FFFFFF",
//           border: "none",
//           borderRadius: "6px",
//           marginTop: "250px",
//           cursor: "pointer",
//           fontWeight: "600",
//         }}
//       >
//         Create Account
//       </button>
//     </div>
//   );
// }

// const inputStyle = {
//   width: "100%",
//   padding: "12px",
//   marginBottom: "12px",
//   border: "1px solid #CBCBCB",
//   borderRadius: "6px",
//   boxSizing: "border-box",
// };

// export default Signup;




import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/profile");
  };

  return (
    <div style={{
      width: "375px",
      height: "812px",
      background: "#F7F8F9",
      margin: "auto",
      padding: "20px",
      boxSizing: "border-box",
    }}>
      <h1>Create your<br />PopX account</h1>

      <input
        name="fullName"
        placeholder="Full Name*"
        style={inputStyle}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone number*"
        style={inputStyle}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email address*"
        style={inputStyle}
        onChange={handleChange}
      />

      <input
        name="password"
        placeholder="Password*"
        type="password"
        style={inputStyle}
        onChange={handleChange}
      />

      <input
        name="company"
        placeholder="Company name"
        style={inputStyle}
        onChange={handleChange}
      />

      <button
        onClick={handleSubmit}
        style={{
          width: "100%",
          height: "46px",
          background: "#6C25FF",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          marginTop: "30px",
        }}
      >
        Create Account
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "1px solid #CBCBCB",
  borderRadius: "6px",
  boxSizing: "border-box",
};

export default Signup;