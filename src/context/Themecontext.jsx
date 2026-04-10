import React, { createContext, useState } from 'react'


export const ThemeAll = createContext()

function Themecontext({ children }) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prev) => prev === "light" ? "dark" : "light")
    }

    return (
        <ThemeAll.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeAll.Provider>
    )
}

export default Themecontext
