import React, { useContext, useEffect, useState } from 'react'
import { ThemeAll } from '../context/Themecontext'
import { useNavigate } from 'react-router'
import LOgDeatils from '../component/LOgDeatils'

function Nav() {

    const { toggleTheme, theme } = useContext(ThemeAll)
    const navigate = useNavigate();
    const [navdata, setNavdata] = useState();
    const [show, setShow] = useState(false)


    useEffect(() => {
        const logUser = JSON.parse(localStorage.getItem("log user"));
        setNavdata(logUser)
    }, [])
    return (
        <div className='flex justify-center h-20 border-b-gray-200 border-b-[0.5px] sticky top-0 z-10 backdrop-blur-2xl'>
            <div className='max-w-7xl h-full w-full flex justify-between items-center'>
                <div className='flex justify-center items-center'>
                    <i class="ri-edit-line  text-3xl text-blue-600"></i>
                    <h2 className='text-2xl font-semibold'>Inkwell</h2>
                </div>
                <div className='flex items-center justify-center gap-7'>
                    {theme === "dark" ? <i onClick={toggleTheme} class="ri-sun-line hover:bg-[#008774] px-2 hover:text-white py-1 rounded-lg"></i> : <i onClick={toggleTheme} class="ri-moon-line hover:bg-[#008774] px-2 hover:text-white py-1 rounded-lg"></i>
                    }
                    {navdata ? (
                        <>
                            <h2 onClick={() => setShow(!show)} className='bg-[#008774] px-2 py-1 cursor-pointer rounded-lg text-white'>{navdata.name}</h2>
                            {show && <div className='w-fit flex flex-col gap-2 px-3 py-2 bg-gray-100 rounded-xl border-1 border-mist-400 absolute top-15'>
                                <h3>{navdata.name}</h3>
                                <p>{navdata.email}</p>
                                <button onClick={() => localStorage.removeItem("log user")} className='bg-[#008774] cursor-pointer px-2 py-1 text-white rounded-lg'>LogOut</button>
                            </div>}
                        </>
                    ) : (<>

                        <button onClick={() => navigate("/login")} className='px-5 py-2 hover:bg-[#008774] flex justify-center items-center rounded-xl hover:text-white transition ease-in duration-150'>Login</button>
                        <button onClick={() => navigate("/register")} className='bg-[#1967ad] px-5 py-2 rounded-xl text-white'>Sign Up</button>
                    </>)}
                </div>
            </div >
        </div >
    )
}

export default Nav
