// import { useState, ChangeEvent } from 'react';
// import validator from "validator"

export default function LoginPage() {
  
    return(
        <main data-aos='fade-up' data-aos-delay="200" id="login">
      <form className="bg-[#f2f2f2] w-full md:w-[350px] lg:w-[480px] mx-auto p-1.5 mt-5 shadow-[0_2px_5px_rgba(0,0,0,0.3)]">
        <div className="p-6 rounded-lg">
          <div className="md:text-2xl text-xl font-bold text-center mb-10 text-blue-500">Login here</div>

          <div className="mb-6">
            <input
              className="p-2 w-full md:w-[270px] lg:w-[380px] border rounded-md border-black mb-2 md:text-sm text-xs text-black"
              type="email"
              placeholder="Enter email"
              name="email"
            />
          </div>

          <div className="pb-6">
            <input
              className="p-2 w-full md:w-[270px] lg:w-[380px] border rounded-md border-black mb-2 md:text-sm text-xs text-black"
              type="text"
              maxLength={11}
              placeholder="Enter password"
              name="password"
            />
          </div>

          <div>
            <button
              className="bg-[#397eff] hover:bg-[#1e1eefe3] p-2 w-full md:w-[270px] lg:w-[380px] h-auto rounded-md text-sm md:text-base"
              id="send"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </main>
    )
}