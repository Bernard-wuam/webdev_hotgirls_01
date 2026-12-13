import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute, Navigate, redirect, useNavigate, useSearch } from '@tanstack/react-router'
import { FormState, useForm } from 'react-hook-form';
import z from "zod"
import { useAuth } from '../context/Auth';
import axios from 'axios';
import { useState } from 'react';
import type { Post } from '../components/post/model/PostModel';

type ApiError = {
  result: string
}

export const Route = createFileRoute('/login')({
  validateSearch: (search) => ({
    redirect: (search.redirect as string) || "/"
  }),
  beforeLoad: ({ context, search }) => {
    if (context.accessToken) {
      throw redirect({
        to: search.redirect
      })
    }
  },
  component: RouteComponent,
})

const loginForm = z.object({
  userNameOrEmail: z.email(),
  password: z.string(),
})


function RouteComponent() {




  //......................................testing.............................
  //......................................somethings..........................

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const context = Route.useRouteContext();
  const { redirect } = Route.useSearch();


  const navigate = useNavigate();
  const { login, isLoggingIn, loginError } = useAuth();

  type LoginForm = z.infer<typeof loginForm>;
  const { reset, register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginForm)
  })

  const onsubmit = async (e: LoginForm) => {
    try {
      await login(e.userNameOrEmail, e.password)
      reset();
      navigate({
        to: redirect
      })

    } catch (error) {

    }
    // try {
    //   setErrorMessage(null);
    //   const res = await axios.post("api/loginuser", e, {
    //     headers: { "Content-Type": "aplication/json" },
    //     withCredentials: true
    //   });

    //   //do something with the response
    //   //save the user token.

    //   console.log(res)
    //   reset();
    //   navigate({to:"/"})

    // } catch (error: unknown) {
    //   if (axios.isAxiosError(error)) {
    //     console.log(error.response)
    //     if (error.response?.status == 502) {
    //       setErrorMessage("Check Network Connection.")
    //       return
    //     }
    //     if (error.response?.status == 401) {
    //       setErrorMessage(error.response.data.result)
    //       return
    //     }
    //     setErrorMessage("Login failed.")
    //   }

    // }
    //login(e.userNameOrEmail, e.password);
    // navigate({ to: "/" })
  }

  return <div className='flex justify-center pt-10'>
    <form onSubmit={handleSubmit(onsubmit)} className='flex  flex-col gap-4 justify-center pt-10 w-fit'>
      <div className='flex flex-col gap-1'>
        <input {...register("userNameOrEmail")} placeholder='username' type="text" className='w-80 border border-gray-500 
      rounded-sm p-2 outline-none focus:border-pink-500 focus:bg-gray-500 text-white' />
        {errors.userNameOrEmail && <span className='text-xs text-red-500'>{errors.userNameOrEmail.message}</span>}
      </div>

      <div className='flex flex-col gap-1'>
        <input {...register("password")} placeholder='password' type="password" className='w-80 border border-gray-500 
      rounded-sm p-2 outline-none  focus:border-pink-500 focus:bg-gray-500 text-white' />
        {errors.password && <span className='text-xs text-red-500'>{errors.password.message}</span>}
      </div>
      <button
        type='submit'
        disabled={!!errors.password || !!errors.userNameOrEmail || isLoggingIn}
        className='bg-pink-500 text-white p-2 hover:bg-pink-600 active:bg-pink-700 
        cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed'>Login</button>
      <div className='text-sm text-red-400 h-10'>
        {loginError}
      </div>
    </form>

  </div>
}
