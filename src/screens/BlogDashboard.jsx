import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

function BlogDashboard() {

    const [shoBlogdata, setShowblogdata] = useState([]);
    const [feShow, setFeshow] = useState(false);


    const navigate = useNavigate()
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("curr_blog_data"));
        setShowblogdata(data)
    }, [])

    const handleDelete = (id) => {
        const updateData = shoBlogdata.filter((_, i) => i !== id);

        localStorage.setItem("curr_blog_data", JSON.stringify(updateData))
    }
    return (
        <div className='w-full h-screen flex justify-center '>
            <div className='max-w-7xl w-full py-8 flex flex-col gap-10'>
                <div className='flex justify-between'>
                    <div className='flex flex-col gap-2'>
                        <h2 className='text-3xl'>Dashboard</h2>
                        <p>Manage your articles, Aryan kumar
                            New Article
                        </p>
                    </div>
                    <button onClick={() => navigate("/dashboard/blogform")} className='w-fit h-fit px-5 py-2 rounded-lg active:scale-105 bg-blue-800 text-white'>+ New Article</button>
                </div>
                <div className='flex justify-between'>
                    <div className='w-[15%] h-24 rounded-lg border-1 border-mist-400 flex flex-col justify-center items-center'>
                        <p className='text-xl' >Total Articles</p>
                        <h2 className='text-3xl font-semibold'>{shoBlogdata?.length || 0}</h2>
                    </div>
                    <div className='w-[15%] h-24 rounded-lg border-1 border-mist-400 flex flex-col justify-center items-center'>
                        <p className='text-xl'>Publice</p>
                        <h2 className='text-3xl font-semibold'>{shoBlogdata.length || 0}</h2>
                    </div>
                    <div className='w-[15%] h-24 rounded-lg border-1 border-mist-400 flex flex-col justify-center items-center'>
                        <p className='text-xl' >Total Draft</p>
                        <h2 className='text-3xl font-semibold'>0</h2>
                    </div>
                </div>
                <div className='w-full border-1 border-mist-300 rounded-2xl  h-full flex flex-col justify-center items-center'>

                    {shoBlogdata?.length !== 1 ? (<button onClick={() => navigate("/dashboard/blogform")} className='w-fit h-fit px-5 py-2 rounded-lg active:scale-105 bg-blue-800 text-white'>+ New Article</button>) :
                        (
                            shoBlogdata?.map((elem, i) => {

                                return (
                                    <div key={i} className="w-full bg-gray-100 p-6">

                                        <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-6 flex justify-between items-start">

                                            {/* Left Content */}
                                            <div className="flex flex-col gap-2">

                                                {/* Title + Badge */}
                                                <div className="flex items-center gap-3">
                                                    <h2 className="text-lg font-semibold text-gray-800">
                                                        {elem.title}
                                                    </h2>

                                                    <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">
                                                        {elem.status}
                                                    </span>
                                                </div>

                                                {/* Subtitle */}
                                                <p className="text-gray-600 text-sm">
                                                    {elem.excerpt}
                                                </p>

                                                {/* Date */}
                                                <p className="text-xs text-gray-400">
                                                    Last updated: Apr 10, 2026
                                                </p>

                                            </div>

                                            {/* Right Icon */}
                                            <div onClick={() => setFeshow(!feShow)} className="text-gray-500 cursor-pointer text-xl">
                                                ⋯
                                                {
                                                    feShow === true ? (<div className='flex flex-col gap-2 w-28  py-3 absolute rounded-xl boder-1 border-mist-600  bg-gray-200'>
                                                        <p onClick={() => handleDelete(i)} className='text-sm text-black hover:bg-white transition duration-150 w-full px-3 py-1'>Delete</p>
                                                        <p className='text-sm text-black hover:bg-white transition duration-150 w-full px-3 py-1'>Draft</p>
                                                        <p onClick={() => navigate("/dashboard/blogform", { state: { blog: elem, i } })} className='text-sm text-black hover:bg-white transition duration-150 w-full px-3 py-1'>Edit</p>
                                                    </div>) : ("")
                                                }
                                            </div>

                                        </div>

                                    </div>
                                )
                            })
                        )}
                </div>
            </div>

        </div>
    )
}

export default BlogDashboard
