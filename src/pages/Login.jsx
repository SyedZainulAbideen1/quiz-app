import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase/firebase";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            alert("Login Successful!");

            navigate("/quiz");

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="page-container">

            <div
                className="glass-card fade-in"
                style={{
                    width: "400px",
                    maxWidth: "90%",
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "10px",
                        fontSize: "30px",
                    }}
                >
                    Welcome Back 👋
                </h1>


                <p
                    style={{
                        textAlign: "center",
                        color: "#6b7280",
                        marginBottom: "30px",
                    }}
                >
                    Login to continue your quiz journey
                </p>


                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email Address"
                        autoComplete="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                        style={{
                            width: "100%",
                            height: "50px",
                            padding: "0 15px",
                            marginBottom: "15px",
                            borderRadius: "12px",
                            border: "1px solid #d1d5db",
                            fontSize: "15px",
                            outline: "none",
                            background: "#ffffff",
                        }}
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                        style={{
                            width: "100%",
                            height: "50px",
                            padding: "0 15px",
                            marginBottom: "20px",
                            borderRadius: "12px",
                            border: "1px solid #d1d5db",
                            fontSize: "15px",
                            outline: "none",
                            background: "#ffffff",
                        }}
                    />


                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            height: "50px",
                            borderRadius: "12px",
                            border: "none",
                            background:
                                "linear-gradient(135deg,#2563eb,#7c3aed)",
                            color: "white",
                            fontSize: "16px",
                            fontWeight: "700",
                            cursor: "pointer",
                            transition: "0.3s",
                        }}
                    >
                        Login
                    </button>


                </form>


                <p
                    style={{
                        textAlign: "center",
                        marginTop: "25px",
                        color: "#374151",
                    }}
                >
                    Don't have an account?{" "}

                    <Link
                        to="/signup"
                        style={{
                            color: "#2563eb",
                            fontWeight: "700",
                        }}
                    >
                        Signup
                    </Link>

                </p>


            </div>

        </div>
    );
}

export default Login;