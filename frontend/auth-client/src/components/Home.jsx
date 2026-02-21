import { useState, useEffect } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useNavigate } from "react-router-dom";
import useLogout from "../hooks/useLogout";
import "../styles/Form.css";

const Home = () => {
    const [user, setUser] = useState();
    const axiosPrivate = useAxiosPrivate();
    let isMounted = false;
    const navigate = useNavigate();
    const logout = useLogout();

    useEffect(() => {
        if (!isMounted) {
            getUser();
            isMounted = true;
        }
    }, []);

    const getUser = async () => {
        try {
            const response = await axiosPrivate.get("/api/me/");
            console.log(response.data);
            setUser(response.data);
        } catch (err) {
            console.error(err);
            navigate("/login");
        }
    };

    const signOut = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <div className="auth-container">
            <h1>Home</h1>
            <h2>Hello, {user ? user.username : "stranger"}</h2>
            <button onClick={() => getUser()}>Click</button>
            <button onClick={() => signOut()}>Sign Out</button>
        </div>
    );
};

export default Home;
