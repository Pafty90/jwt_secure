import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import useAuth from "../hooks/useAuth";
import useLogout from "../hooks/useLogout";

const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const refresh = useRefreshToken();
    const { auth, persist } = useAuth();
    const logout = useLogout();
    let isMounted = false;

    useEffect(() => {
        if (!isMounted) {
            isMounted = true;
            const verify = async () => {
                if (!persist && !auth?.accessToken) {
                    try {
                        await logout();
                    } catch (err) {
                        console.error(err);
                    } finally {
                        setIsLoading(false);
                    }
                    return;
                }

                if (persist && !auth?.accessToken) {
                    try {
                        await refresh();
                    } catch (err) {
                        console.error(err);
                    } finally {
                        setIsLoading(false);
                    }
                } else {
                    setIsLoading(false);
                }
            };
            verify();
        }
    }, []);

    if (isLoading) return <p>Loading...</p>;

    return <Outlet />;
};

export default PersistLogin;
