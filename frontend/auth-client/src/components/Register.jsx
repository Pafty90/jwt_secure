import "../styles/Form.css";
import { useRef, useState, useEffect } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";

const REGISTER_URL = "/api/register/";

const Register = () => {
    const usernameRef = useRef();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState("");

    useEffect(() => {
        usernameRef.current.focus();
    }, []);

    useEffect(() => {
        setErrors("");
    }, [username, password]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(REGISTER_URL, { username, password });
            setUsername("");
            setPassword("");
            alert(
                "Registration successful. You can now log in and start using your account.",
            );
        } catch (err) {
            if (!err?.response) {
                alert("No Server Response");
            } else if (err.response?.status === 400) {
                const errors = err.response?.data;

                if (errors && typeof errors === "object") {
                    const formattedErrors = Object.entries(errors).flatMap(
                        ([field, messages]) =>
                            messages.map(
                                (message) => `Error in ${field}: ${message}`,
                            ),
                    );

                    setErrors(formattedErrors);
                }
            } else {
                alert("Registration Failed");
            }
        }
    };

    return (
        <div className="auth-container">
            {errors &&
                errors.map((error, index) => (
                    <p key={index} className="glass-error">
                        ⚠️ {error}
                    </p>
                ))}
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    ref={usernameRef}
                    autoComplete="off"
                    onChange={(e) => {
                        setUsername(e.target.value);
                    }}
                    required
                />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    autoComplete="off"
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                    required
                />
                <button>Sign Up</button>
            </form>
            <p>
                Already registered?
                <span>
                    <Link to="/login">Sign In</Link>
                </span>
            </p>
        </div>
    );
};

export default Register;
