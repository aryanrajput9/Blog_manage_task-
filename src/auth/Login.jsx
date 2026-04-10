import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

function Login() {
    const navigate = useNavigate();

    const { register, reset, handleSubmit } = useForm()

    const logHandleSubmit = (data) => {

        const userData = JSON.parse(localStorage.getItem("re user"));

        const matchUsers = userData.find((user) =>
            user.email === data.email && user.password === data.password)

        if (matchUsers) {
            localStorage.setItem("log user", JSON.stringify(matchUsers));
            toast("login successFull");
            navigate("/dashboard")
        } else {
            toast("unotheraised person")
        }
    }

    return (
        <div className='w-full flex justify-center items-center h-screen'>
            <div className='w-lg border-1 border-mist-400 flex flex-col justify-center items-center px-4 py-10 rounded-2xl gap-3'>
                <div className='flex flex-col gap-2 justify-center items-center'>
                    <i class="ri-edit-line text-2xl w-[50px] h-[50px] flex justify-center items-center rounded-full bg-[#0056a4] text-white"></i>
                    <h2 className='text-3xl'>Welcome Back</h2>
                    <p>Sign in to your account to continue</p>
                </div>
                <div className='w-full px-15'>
                    <form onSubmit={handleSubmit(logHandleSubmit)} className='flex flex-col w-full gap-5'>
                        <label htmlFor="" className='flex flex-col w-full font-semibold'>Email
                            <input {...register("email")} className='border-1 border-mist-400 w-full h-10 rounded-lg  p-2 font-medium' type="email" placeholder='Enter Email Id' />
                        </label>
                        <label htmlFor="" className='flex flex-col font-semibold'>Password
                            <input {...register("password")} className='border-1 border-mist-400 w-full h-10 rounded-lg  p-2 font-medium' type="password" placeholder='Enter Password' />
                        </label>
                        <button className='w-full bg-[#0056a4] p-2 text-white rounded-lg'>Sign In</button>
                    </form>
                </div>
                <div className='flex gap-2 group:'>
                    <p className='text-mist-500'>Don't have an account? </p>
                    <button onClick={() => navigate("/register")} className='text-[#0056a4]  cursor-pointer'>Sign Up</button>
                </div>
            </div>
        </div>
    )
}

export default Login
