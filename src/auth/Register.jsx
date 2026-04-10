import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { authContext } from '../context/AuthContext'

function Register() {
    const [selected, setSelected] = useState("")
    const navigate = useNavigate()
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [users, setUsers] = useState([]);

    const HandleInputData = (data) => {
        setUsers((prev) => {
            const update = [...prev, data];

            localStorage.setItem("re user", JSON.stringify(update));


            return update
        });

        reset();

        if (data) {
            toast("Register successfull")
        } else {
            toast("please Register")
        }
    }
    return (
        <div className='w-full flex justify-center items-center h-auto p-10'>
            <div className='w-2xl border-1 border-mist-400 h-auto flex flex-col justify-center items-center gap-10 px-15 py-10 rounded-2xl'>
                <div className='flex flex-col gap-2 flex flex-col justify-center items-center'>
                    <i class="ri-edit-line w-[50px] h-[50px] rounded-full bg-[#0056a4] flex justify-center items-center text-white text-2xl"></i>
                    <h2 className='text-2xl font-semibold'>Create an Account</h2>
                    <p>Join Inkwell to start reading or writing</p>
                </div>
                <div className='w-full'>
                    <form onSubmit={handleSubmit(HandleInputData)} className='flex flex-col gap-5 justify-start items-center w-full'>
                        <label className='flex flex-col w-full gap-2'>Name
                            <input {...register("name", { required: "Enter Your Name" })} className='rounded-lg border-1 border-mist-400 h-10 p-3' type="text" placeholder='Enter Your Name' />
                        </label>
                        {errors.name && <p className='text-red-700 flex justify-start items-start w-full'>{errors.name.message}</p>}
                        <label className='flex flex-col w-full gap-2'>Email
                            <input {...register("email", { required: "Enter your email" })} className='rounded-lg border-1 border-mist-400 h-10 p-3' type="email" placeholder='Enter Your Email Id' />
                        </label>
                        {errors.email && <p className='text-red-700 flex justify-start items-start w-full'>{errors.email.message}</p>}
                        <label className='flex flex-col w-full gap-2'>Password
                            <input {...register("password", {
                                required: "Enter your password",
                                maxLength: 8,
                                minLength: 3
                            })} className='rounded-lg border-1 border-mist-400 h-10 p-3' type="password" placeholder='Enter Your Password' />
                        </label>
                        {errors.password && <p className='text-red-700 flex justify-start items-start w-full'>{errors.password.message}</p>}
                        <label className='flex flex-col w-full gap-2'>Conform Password

                            <input {...register("conformpassword", {
                                required: "Enter Your conform password",

                            })} className='rounded-lg border-1 border-mist-400 h-10 p-3' type="conformpassword" placeholder='Enter Your Conform Password' />
                        </label>
                        {errors.conformpassword && <p className='text-red-700 flex justify-start items-start w-full'>{errors.conformpassword.message}</p>}

                        <h2 class="text-lg font-semibold mb-4 text-start w-full">Account Type</h2>
                        <div className='flex gap-4'>

                            {/* Reader */}
                            <label className={`flex-1 border p-5 rounded-xl cursor-pointer 
                            ${selected === "reader" ? "bg-blue-100 border-blue-500" : "bg-white"}`}>

                                <input
                                    {...register("role", { required: "Select role" })}
                                    type="radio"
                                    value="reader"
                                    className='hidden'
                                />

                                <h3 className='font-semibold'>Reader</h3>
                                <p className='text-sm text-gray-500'>Read articles</p>
                            </label>

                            {/* Author */}
                            <label className={`flex-1 border p-5 rounded-xl cursor-pointer 
                            ${selected === "auther" ? "bg-blue-100 border-blue-500" : "bg-white"}`}>

                                <input
                                    {...register("role", { required: "Select role" })}
                                    type="radio"
                                    value="auther"
                                    className='hidden'
                                />

                                <h3 className='font-semibold'>Author</h3>
                                <p className='text-sm text-gray-500'>Write & publish</p>
                            </label>

                        </div>
                        <button className='w-full bg-[#0056a4] rounded-lg text-white p-2'>Create Account</button>
                        <div className='flex gap-2 group:'>
                            <p className='text-mist-500'>Already have an account?</p>
                            <button onClick={() => navigate("/login")} className='text-[#0056a4] cursor-pointer '>Sign In</button>
                        </div>
                    </form>
                </div>
            </div >

        </div >
    )
}

export default Register
