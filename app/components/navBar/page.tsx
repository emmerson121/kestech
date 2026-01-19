import Link from "next/link"

export default function Navbar () {
    return(
        <div className="h-80px bg-amber-100 text-black rounded-md m-0 mb-20" >
        <div className="flex justify-center mt-2 mb-20 p-[10px]">
         <nav className="bg-white text-black w-[600px] h-[50px] flex justify-around items-center m-0 gap-8 rounded-md">
                <div>Home Icon</div>

                <div className="flex gap-8 text-xs">
                    <Link href='' className="">Home</Link>
                    <Link href=''>About</Link>
                    <Link href=''>Contact Us</Link>
                </div>

                <div>
                <Link href='#services' className="bg-blue-950 text-white w-[90px] h-auto p-2 text-xs rounded-md shadow-amber-400">Services</Link>
                </div>
            </nav>
        </div>
        </div>
    )
}