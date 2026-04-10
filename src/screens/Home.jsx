import React, { useContext } from 'react'
import { ThemeAll } from '../context/Themecontext'
import { BlogContext } from '../context/Blogcontext';

function Home() {
    const { theme } = useContext(ThemeAll);
    const { allBlogData } = useContext(BlogContext)


    return (
        <div className='h-screen flex justify-center'>
            <div className='max-w-7xl p-10 flex flex-col gap-10 w-full justify-start items-center'>
                <div className='flex flex-col gap-2.5 justify-center items-center max-w-2xl text-center'>
                    <h2 className='text-5xl flex gap-1.5 justify-center items-center font-bold'>Welcome to <span className={`${theme === "dark" ? "text-[#008c75]" : "text-[#0056a4]"}`}>Inkwell</span></h2>
                    <p className='text-gray-500 text-lg'>Discover thoughtful articles on technology, programming, and software engineering from passionate writers.</p>
                </div>
                <div className='w-full flex flex-col gap-5'>
                    <h2 className='text-2xl font-semibold'>Latest Articles</h2>
                    <div className='flex w-full justify-between'>
                        {allBlogData.map((elem) => {
                            return (
                                <div key={elem.id} className={`${theme === 'dark' ? "w-3/12 group h-fit rounded-xl flex flex-col gap-5 p-5 border-1 border-gray-300 hover:border-[1px] hover:border-[#008c75] transition duration-100" : 'w-3/12 group h-fit rounded-xl flex flex-col gap-5 p-5 border-1 border-gray-300 hover:border-[1px] hover:border-[#0056a4] transition duration-100'}`}>
                                    <div className='flex flex-wrap gap-2'>
                                        {elem.category.map((cat) => {
                                            return (<h4 className={`${theme === 'dark' ? "bg-gray-900 rounded-2xl px-2.5 text-[12px] py-1 w-fit" : "bg-gray-200 rounded-2xl px-2.5 text-[12px] py-1 w-fit"}`}>{cat}</h4>)
                                        })}


                                    </div>
                                    <h2 className={`${theme === "dark" ? "group-hover:text-[#008c75] text-xl font-semibold" : "text-xl font-semibold group-hover:text-[#0056a4] transition duration-100"}`}>{elem.title}</h2>
                                    <p className='line-clamp-3 text-gray-500 text-md'>{elem.content}</p>
                                    <div className='flex justify-between'>
                                        <p className='text-gray-500 flex gap-2 justify-center items-center'><i class="ri-user-3-line"></i>{elem.author}</p>
                                        <p className='text-gray-500 flex gap-2 justify-center items-center'><i class="ri-calendar-line"></i>{elem.date}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Home
