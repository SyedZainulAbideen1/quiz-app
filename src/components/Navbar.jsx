import { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase/firebase";

function Navbar() {
  const navigate = useNavigate();

  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);

      alert("Logout Successful!");

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <nav
      style={{
        width: "100%",
        background: "#1e293b",
        color: "#ffffff",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left Side */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            background: "linear-gradient(135deg,#2563eb,#7c3aed)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          Q
        </div>

        <div>
          <h2
            style={{
              fontSize: "22px",
              margin: 0,
            }}
          >
            Quiz App
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "13px",
              color: "#cbd5e1",
            }}
          >
            React + Firebase
          </p>
        </div>
      </div>

      {/* Right Side */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            color: "#e2e8f0",
            fontWeight: "500",
          }}
        >
          {userEmail}
        </span>

        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            color: "#ffffff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;