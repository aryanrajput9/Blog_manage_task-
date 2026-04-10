import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router'


function BlogForm() {
    const navigate = useNavigate();
    const { register, reset, handleSubmit, getValues } = useForm();
    const [blogdata, setBlogdata] = useState([]);
    const location = useLocation();

    const editData = location.state?.blog
    const editIndex = location.state?.i;

    useEffect(() => {
        if (editData) {
            reset(editData);
        }
    }, [editData])

    const HandleinputBlog = (data, exdata) => {

        const updateData = {
            title: data.title,
            excerpt: data.excerpt,
            content: data.content,
            tags: data.tags,
            status: exdata.status
        }
        setBlogdata((prev) => {
            const update = [...prev, updateData];
            localStorage.setItem("curr_blog_data", JSON.stringify(update))
            return update
        })

        reset()
    }
    return (
        <div className=' w-full flex flex-col'>

            <div className="w-full min-h-screen bg-gray-100 flex justify-start items-center p-10 gap-5 flex-col">
                <h2 onClick={() => navigate(-1)} className='bg-mist-300 px-2 py-2 rounded-xl cursor-pointer'>Back to Dashboard</h2>
                <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8 flex flex-col gap-6">

                    {/* Heading */}
                    <h2 className="text-lg font-semibold text-gray-800">
                        Create New Article
                    </h2>
                    <form onSubmit={handleSubmit(HandleinputBlog)}>
                        {/* Title */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">Title</label>
                            <input
                                {...register("title")}
                                type="text"
                                placeholder="Enter a compelling title..."
                                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Excerpt */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">Excerpt</label>
                            <textarea
                                {...register("excerpt")}
                                rows="2"
                                placeholder="Write a brief summary of your article..."
                                className="border border-gray-300 rounded-md p-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                            <p className="text-xs text-gray-500">
                                A short description that appears on the blog listing
                            </p>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">Content</label>
                            <textarea
                                {...register("content")}
                                rows="10"
                                placeholder="Write your article content here... (Markdown supported)"
                                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                            <p className="text-xs text-gray-500">
                                Supports Markdown: # for headers, **bold**, *italic*, code, etc.
                            </p>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">Tags</label>
                            <input
                                {...register("tags")}
                                type="text"
                                placeholder="Add tags (press Enter to add)"
                                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <p className="text-xs text-gray-500">
                                Add up to 5 tags to help readers find your article
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 mt-4">

                            <button type='button' onClick={() => HandleinputBlog(getValues(), { status: "draft" })} className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100">
                                Save as Draft
                            </button>

                            <button type='button' onClick={() => HandleinputBlog(getValues(), { status: "publice" })} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                Publish
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div >
    )
}

export default BlogForm
