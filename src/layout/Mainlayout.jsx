import React, { useContext } from 'react'
import Nav from '../screens/Nav'
import { Outlet } from 'react-router'
import { ThemeAll } from '../context/Themecontext'

function Mainlayout() {
    const { theme } = useContext(ThemeAll)
    return (
        <div className={`${theme === "dark" ? "bg-[#040609] text-white" : ""}`}>
            <Nav />
            <Outlet />
        </div>
    )
}

export default Mainlayout
