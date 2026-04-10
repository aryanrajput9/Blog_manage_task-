import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router';

function ProtectDashboard() {
    const users = JSON.parse(localStorage.getItem("log user"));
    const location = useLocation();

    if (!users) {
        return <Navigate to='/' />
    }

    if (users.role === "reader" && location.pathname !== "/dashboard/readerdashboard") {
        return <Navigate to="/dashboard/readerdashboard" />;
    }

    if (users.role === "auther" && location.pathname !== "/dashboard/authordashboard" && location.pathname !== "/dashboard/blogform") {
        return <Navigate to="/dashboard/authordashboard" />;
    }

    return <Outlet />
}

export default ProtectDashboard