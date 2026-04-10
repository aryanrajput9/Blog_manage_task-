import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from '../auth/Login'
import Home from '../screens/Home'
import Mainlayout from '../layout/Mainlayout'
import Register from '../auth/Register'
import DashBoard from '../screens/DashBoard'
import ProtectDashboard from './ProtectDashboard'
import ReaderDashboard from '../screens/ReaderDashboard'
import AutherDashboard from '../screens/AutherDashboard'
import BlogForm from '../screens/BlogForm'





function Approutes() {
    const routes = createBrowserRouter([
        {
            path: "",
            element: <Mainlayout />,
            children: [
                {
                    path: "",
                    element: <Home />
                },
                {
                    path: "login",
                    element: <Login />
                },
                {
                    path: "register",
                    element: <Register />
                },
                {
                    path: "dashboard",
                    element: <ProtectDashboard />,
                    children: [

                        {
                            path: "readerdashboard",
                            element: <ReaderDashboard />
                        },
                        {
                            path: "authordashboard",
                            element: <AutherDashboard />
                        },
                        {
                            path: "blogform",
                            element: <BlogForm />
                        }
                    ]
                }
            ]
        }
    ])
    return (
        <>

            <RouterProvider router={routes}></RouterProvider>
        </>
    )
}

export default Approutes
