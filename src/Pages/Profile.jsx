function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        width: "375px",
        height: "812px",
        background: "#F7F8F9",
        margin: "auto",
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          padding: "20px",
          fontWeight: "600",
          fontSize: "18px",
        }}
      >
        Account Settings
      </div>

      <div
        style={{
          background: "#FFFFFF",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
            }}
          />

          <div>
            <h3>{user?.fullName}</h3>
            <p>{user?.email}</p>
          </div>
        </div>

        <p style={{ marginTop: "20px" }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore.
        </p>
      </div>
    </div>
  );
}

export default Profile;