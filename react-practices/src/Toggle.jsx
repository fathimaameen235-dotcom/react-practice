import { useState } from "react";

function Toggle() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black"
      }}
    >
      <h1>{dark ? "Dark Mode" : "Light Mode"}</h1>
      
      <button onClick={() => setDark(!dark)}>
        {dark ? "Switch to Light" : "Switch to Dark"}
      </button>
    </div>
  );
}

export default Toggle;