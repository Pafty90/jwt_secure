import "../styles/Form.css";
import { useRef, useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import axios from "../api/axios";
import { Link, useNavigate, useLocation } from "react-router-dom";

const LOGIN_URL = "/api/login/";

const Login = () => {
    const { setAuth, persist, setPersist } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const usernameRef = useRef();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        usernameRef.current.focus();
    }, []);

    useEffect(() => {
        setErrors([]);
    }, [username, password]);

    useEffect(() => {
        localStorage.setItem("persist", persist);
    }, [persist]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                LOGIN_URL,
                { username, password },
                { withCredentials: true },
            );
            const accessToken = response?.data?.access;
            setAuth({ username, accessToken });
            setUsername("");
            setPassword("");
            navigate(from, { replace: true });
        } catch (err) {
            if (!err?.response) {
                alert("No Server Response");
            } else if (err.response?.status === 400) {
                const errors = err.response?.data;

                if (errors && typeof errors === "object") {
                    const formattedErrors = Object.entries(errors).flatMap(
                        ([field, messages]) =>
                            messages.map((message) => {
                                if (["password", "username"].includes(field)) {
                                    return `Error in ${field}: ${message}`;
                                } else {
                                    return `Error: ${message}`;
                                }
                            }),
                    );

                    setErrors(formattedErrors);
                }
            } else if (err.response?.status === 401) {
                const detail = err.response?.data?.detail;
                setErrors([`Unauthorized : ${detail}`]);
            } else {
                alert("Login Failed");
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
            <h1>Login</h1>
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
                <button>Sign In</button>
                <div className="persistCheck">
                    <input
                        type="checkbox"
                        id="persist"
                        onChange={() => setPersist((prev) => !prev)}
                        checked={persist}
                    />
                    <label htmlFor="persist">Trust This Device</label>
                </div>
            </form>
            <p>
                Need an Account?
                <span>
                    <Link to="/register">Sign Up</Link>
                </span>
            </p>
        </div>
    );
};

export default Login;
