import Link from "next/link"
import LoginPage from "../loginPage/page"

export default function SignUp() {

    return(
        <main className="">
            <div className="p-4 text-center">
                <div className="mb-[30px]">
                <h1 className="text-blue-500 text-3xl font-bold">Create an account</h1>
                <p className="text-black text-sm">Fill in your details below to create an account</p>
                </div>

                <form action="" className="bg-[#f2f2f2] p-4 w-[500px] mb-[30px] rounded-md mx-auto shadow-[0_2px_5px_rgba(0,0,0,0.3)]">
                    <div className="w-full mb-6 mx-auto pt-4">
                    <input type="text" placeholder="Enter name" className="text-black text-sm p-2 w-full h-[40px] border-1 rounded-md border-black" />
                    </div>

                    <div className="w-full mb-6 mx-auto">
                    <input type="text" placeholder="Enter email" className="text-black text-sm p-2 w-full h-[40px] border-1 rounded-md border-black" />
                    </div>

                    <div className="w-full mb-6 mx-auto">
                    <input type="number" placeholder="Phone number" className="text-black text-sm p-2 w-full h-[40px] border-1 rounded-md border-black" />
                    </div>

                    <div className="w-full mb-8 mx-auto">
                    <input type="text" placeholder="Enter password" className="text-black text-sm p-2 w-full h-[40px] border-1 rounded-md border-black" />
                    </div>

                    <div className="w-full mb-8 mx-auto">
                    <input type="text" placeholder="Confirm password" className="text-black text-sm p-2 w-full h-[40px] border-1 rounded-md border-black" />
                    </div>

                    <div className="w-full mb-6">
                    <button className="bg-blue-500 w-full h-10 text-white text-xl rounded-md font-bold">Sign Up</button>
                    </div>
                
                </form>

                <div className="text-center">
                <div className="text-black text-base">Have an existing account?</div>
                <div><a href='#login' className="text-blue-500 text-sm underline font-bold">Login now</a></div>
                </div>
            </div>
        </main>
    )
}