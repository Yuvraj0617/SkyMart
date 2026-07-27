import React from 'react'
import LoginForm from '../Components/Login-form'
import { Zap, } from "lucide-react";
export default function Login() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-black lg:flex-row">
         <div className="relative flex flex-1 flex-col justify-center overflow-hidden px-5 py-10 sm:px-12 sm:py-16 lg:px-20">
        {/* subtle background glow */}
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />

        <div className="relative z-10 max-w-xl">
          {/* Logo */}
          <div className="mb-12 flex items-center gap-3 sm:mb-16 lg:mb-24">
            <div className="flex items-center justify-center h-11 w-11 rounded-full bg-[#c8f400]">
              <Zap className="h-6 w-6 text-black fill-black" />
            </div>
            <span className="text-2xl font-bold text-white">
              Sky<span className="text-[#c8f400]">Mart</span>
            </span>
          </div>

          {/* Eyebrow */}
          <p className="text-[#c8f400] font-semibold tracking-[0.2em] text-sm mb-4">
            WELCOME BACK
          </p>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-medium leading-[1.08] text-white sm:text-5xl xl:text-6xl">
            Shop the future.
            <br />
            <span className="text-[#c8f400]">Today.</span>
          </h1>

          {/* Subtext */}
          <p className="mb-10 max-w-md text-base text-gray-400 sm:mb-14 sm:text-lg">
            Thousands of products, lightning-fast delivery, and prices that
            make your wallet happy.
          </p>

          {/* Stats */}
          <div className="grid max-w-xl grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:gap-4">
            <div className="rounded-xl border border-gray-800 px-3 py-5 text-center sm:py-6">
              <p className="text-2xl font-bold text-[#c8f400]">20K+</p>
              <p className="text-gray-400 text-sm mt-1">Products</p>
            </div>
            <div className="rounded-xl border border-gray-800 px-3 py-5 text-center sm:py-6">
              <p className="text-2xl font-bold text-[#c8f400]">50K+</p>
              <p className="text-gray-400 text-sm mt-1">Users</p>
            </div>
            <div className="rounded-xl border border-gray-800 px-3 py-5 text-center sm:py-6">
              <p className="text-2xl font-bold text-[#c8f400]">4.9★</p>
              <p className="text-gray-400 text-sm mt-1">Rating</p>
            </div>
          </div>
        </div>
      </div>

      <LoginForm />
    </div>
  )
}
