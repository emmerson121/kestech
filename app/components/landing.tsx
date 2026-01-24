import Image, { StaticImageData } from "next/image"
import Link from "next/link"
// import eSim9 from './img/eSim9.jpg'
// import backgroundImg from './img/backgroundImg.jpg'
import network from './img/network.png'
import mainsim from './img/mainsim.png'
import { JSX } from "react"
import FooterPage from "./footer/page"
import Navbar from "./navBar/page"
import VirtualSim from "../eSim/page"
import { airtimeServices } from "../airtime/data"
import AirtimePage from "../airtime/page"

interface MyCard {
    // icon: StaticImageData;
    image: JSX.Element;
    cardHead: string;
    cardText: string;
}

interface MyCard1 {
    icon: StaticImageData;
    cardHead1: string;
    cardText1: string;
}

interface MyCard2 {
    title: string;
    mainText: string;
    readMore: string;
    href: string;
}

export default function LandingPage(){
    const card: MyCard[] = [
        {image: <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 128C128 92.7 156.7 64 192 64L386.7 64C403.7 64 420 70.7 432 82.7L493.3 144C505.3 156 512 172.3 512 189.3L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM224 320C206.3 320 192 334.3 192 352L192 392L320 392L320 320L224 320zM192 480C192 497.7 206.3 512 224 512L272 512L272 440L192 440L192 480zM448 480L448 440L320 440L320 512L416 512C433.7 512 448 497.7 448 480zM448 352C448 334.3 433.7 320 416 320L368 320L368 392L448 392L448 352z"/></svg>, cardHead: 'Instant Activation', cardText: 'Set up your mobile plan in minutes from anywhere. No shops. No plastic SIMs.'},
        {image: <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M119.7 263.7L150.6 294.6C156.6 300.6 164.7 304 173.2 304L194.7 304C203.2 304 211.3 307.4 217.3 313.4L246.6 342.7C252.6 348.7 256 356.8 256 365.3L256 402.8C256 411.3 259.4 419.4 265.4 425.4L278.7 438.7C284.7 444.7 288.1 452.8 288.1 461.3L288.1 480C288.1 497.7 302.4 512 320.1 512C337.8 512 352.1 497.7 352.1 480L352.1 477.3C352.1 468.8 355.5 460.7 361.5 454.7L406.8 409.4C412.8 403.4 416.2 395.3 416.2 386.8L416.2 352.1C416.2 334.4 401.9 320.1 384.2 320.1L301.5 320.1C293 320.1 284.9 316.7 278.9 310.7L262.9 294.7C258.7 290.5 256.3 284.7 256.3 278.7C256.3 266.2 266.4 256.1 278.9 256.1L313.6 256.1C326.1 256.1 336.2 246 336.2 233.5C336.2 227.5 333.8 221.7 329.6 217.5L309.9 197.8C306 194 304 189.1 304 184C304 178.9 306 174 309.7 170.3L327 153C332.8 147.2 336.1 139.3 336.1 131.1C336.1 123.9 333.7 117.4 329.7 112.2C326.5 112.1 323.3 112 320.1 112C224.7 112 144.4 176.2 119.8 263.7zM528 320C528 285.4 519.6 252.8 504.6 224.2C498.2 225.1 491.9 228.1 486.7 233.3L473.3 246.7C467.3 252.7 463.9 260.8 463.9 269.3L463.9 304C463.9 321.7 478.2 336 495.9 336L520 336C522.5 336 525 335.7 527.3 335.2C527.7 330.2 527.8 325.1 527.8 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320z"/></svg>, cardHead: 'Global-Ready', cardText: 'Roam, and call without stress in 190+ countries.'},
        // {icon: network, cardHead: '', cardText: ''}
    ]

    const card1: MyCard1[] = [
        // {icon: network, cardHead1: 'Network Connection', cardText1: 'Always connect to the best phone line available with our smart network switching.'}
        {icon: network, cardHead1: 'Network Connection', cardText1: 'Connect with family and friends with the best airtime and mobile data plans without constantly switching data networks.'}
    ]

    const card2: MyCard2[] = [
        {title: 'e-SIM', mainText: 'e-SIm powers your life with simple, powerful mobile plans - no shops, no plastic, no contracts. Activate anywhere, stay connected everywhere.', readMore: 'Read more', href: "/eSim"},
        {title: 'Airtime/Data Subscriptions', mainText: 'e-SIm powers your life with simple, powerful mobile plans - no shops, no plastic, no contracts. Activate anywhere, stay connected everywhere.', readMore: 'Read more', href: "/airtime"},
        {title: 'Foreign Numbers', mainText: 'e-SIm powers your life with simple, powerful mobile plans - no shops, no plastic, no contracts. Activate anywhere, stay connected everywhere.', readMore: 'Read more', href: "/foreign-numbers"}
    ]

    return(
        <main className="bg-blue-500 text-white m-0 w-full p-[20px]" >
            <div className="h-80px bg-amber-500 text-black rounded-md m-0 mb-20">
            {/* Nav bar */}
           <Navbar /> 
        </div>

        {/* Hero section */}
        <section className="bg-[#f2f2f2] w-full h-[400px] rounded-md m-auto">
            <div className="flex justify-center gap-6 items-center w-full h-auto p-12 pb-8">

                <div className="w-[50%]">
                    <div className="text-5xl text-blue-950 font-bold mb-4">Mobile Plans Purchase, In Seconds</div>
                    <p className="mb-12 text-blue-950">Your destination to unlimited eSIMs, Airtime, Data, and Foreign numbers purchase.</p>

            
                    <div className="flex items-center gap-4">
                    <div className="bg-blue-950 text-white w-[140px] h-auto p-2 text-base rounded-md text-center">Sign up</div>
                    <div className="bg-blue-950 text-white w-[140px] h-auto p-2 text-base rounded-md text-center">Login</div>
                    </div>
                </div>

                <div className="w-[40%] h-auto">
                    {/* <Image src={backgroundImg} alt='' className="w-full h-full rounded-md" /> */}
                </div>
            </div>
        </section>

        {/* Services */}
        <section className="mb-20 mt-20" id="services">
            <h1 className="text-white text-center text-3xl font-bold mb-6">Services</h1>

            <div className="flex justify-center items-center gap-12 pb-14">
                {card2.map((item, id) => (
                <div className="w-[340px] h-auto bg-[#f2f2f2] text-black p-4 rounded-md" key={id}>
                <h2 className="mt-4 mb-4 text-xl font-bold">{item.title}</h2>

                <p className="text-sm mb-4">{item.mainText}</p>

                <Link href={item.href} className="bg-blue-950 w-[80px] h-auto p-2 rounded-md text-white text-xs font-bold mt-4 mb-4">{item.readMore}</Link>
                </div>
                ))}                 
            </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-20 bg-[#f2f2f2] p-6">
        <div className="text-black text-center">
            <p className="font-bold text-xs mb-4">Why Choose Us?</p>

            <div className="flex justify-center gap-2">
            <h1 className="text-5xl text-blue-950 font-bold mb-6">Easy.</h1>
            <h1 className="text-5xl text-blue-950 font-bold mb-6">Private.</h1>
            <h1 className="text-5xl text-blue-950 font-bold mb-6">Trusted</h1>
            </div>
            <p className="w-[495px] text-sm text-center m-auto">Tired of confusing plans, hidden fees, rising costs and outdated sim cards? Our various services offers a new way to connect - smarter, simpler, and built for everyday life.</p>
        </div>

        <div className="flex justify-around items-center p-4 mt-6 mb-6">
            <div className="w-[400px] h-auto">
                <Image src={mainsim} alt="" className="w-full h-full rounded-md" />
            </div>

            <div className=" flex items-center gap-7">
            <div className="grid gap-14">
            <div className="border w-1 h-24 bg-[#fff]"><div className="w-1 h-16 bg-black"></div></div>
            <div className="border w-1 h-24 bg-[#fff]"><div className="w-1 h-16 bg-black"></div></div>
            <div className="border w-1 h-24 bg-[#fff]"><div className="w-1 h-16 bg-black"></div></div>
            </div>

            <div className="grid">
                {card.map((item, id) => (
            <div className="bg-[#f2f2f2] text-black w-[500px] h-auto rounded-md mb-6 p-4" key={id}>
                <div className="flex gap-[20px]">
                <div className="bg-white rounded-[50%] w-[60px] h-auto p-2 mb-6 mt-2">
                    {item.image}
                </div>

                <div className="mt-4">
                <div className="font-bold text-xl mb-2">{item.cardHead}</div>
                <p className="font-bold text-sm mb-4">{item.cardText}</p>
                </div>
                </div>
            </div>
            ))}

            {card1.map((app, id) => (
            <div className="bg-[#f2f2f2] text-black w-[500px] h-auto rounded-md p-4" key={id}>
                <div className="flex gap-[20px]">
                <div className="bg-white rounded-[50%] w-[60px] h-auto p-2 mb-6 mt-2">
                    <Image src={app.icon} alt='' className="w-full h-full" />
                </div>

                <div className="mt-4">
                <div className="font-bold text-xl mb-2">{app.cardHead1}</div>
                <p className="font-bold text-sm mb-4">{app.cardText1}</p>
                </div>
                </div>
            </div>
            ))}
            </div>
            </div>
        </div>
        
        </section>

        {/* How it works */}
        <section className="bg-[#f2f2f2] rounded-md text-black text-center pb-8 mb-20">
            <div className="text-xl font-bold mt-10 p-6">How It Works</div>
            <p className="text-sm mb-16">The usage of this website is very simple. Leverage the steps below and enjoy our services to the fullest</p>

            <div className="w-full flex justify-center items-center gap-[40px]">
            <div className="">
                    <div className="flex w-[115px] m-auto">
                       <div className="bg-[#000] text-white w-[35px] h-[40px] rounded-[50%] p-2 text-lg font-bold text-center">1</div>
                    <div className="w-[70px] h-auto rounded-[50%] bg-[#f2f2f2] p-4 m-auto mb-6 border border-black border-dashed">
                        <svg className="w-full h-full " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"/></svg>
                        {/* <Image src='' alt="" /> */}
                    </div>
                    </div>

                <div className="text-center w-[250px]">
                    <div className="font-bold text-lg text-black">Create an account</div>
                    <p className="text-[#9b9494b5] text-xs">Sign up with us and enjoy our services.</p>
                </div>
                </div>


                <div className="">
                    <div className="flex w-[115px] m-auto">
                        <div className="bg-[#000] text-white w-[35px] h-[40px] rounded-[50%] p-2 text-lg font-bold text-center">2</div>
                    <div className="w-[70px] h-auto rounded-[50%] bg-[#f2f2f2] p-4 m-auto mb-6 border border-black border-dashed">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 96C92.7 96 64 124.7 64 160L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 256C576 220.7 547.3 192 512 192L136 192C122.7 192 112 181.3 112 168C112 154.7 122.7 144 136 144L520 144C533.3 144 544 133.3 544 120C544 106.7 533.3 96 520 96L128 96zM480 320C497.7 320 512 334.3 512 352C512 369.7 497.7 384 480 384C462.3 384 448 369.7 448 352C448 334.3 462.3 320 480 320z"/></svg>
                        {/* <Image src='' alt="" /> */}
                    </div>
                    </div>

                <div className="text-center w-[250px]">
                    <div className="font-bold text-lg text-black">Fund your wallet</div>
                    <p className="text-[#9b9494b5] text-xs">Add funds to your account for eligibility to purchase your favorite sevices.</p>
                </div>
                </div>

                <div className="">
                    <div className="flex w-[115px] m-auto">
                        <div className="bg-[#000] text-white w-[35px] h-[37px] rounded-[50%] p-2 text-lg font-bold text-center">3</div>
                    <div className="w-[70px] h-auto rounded-[50%] bg-[#f2f2f2] p-4 m-auto mb-6 border border-black border-dashed">
                        <svg className="w-full h-full " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"/></svg>
                        {/* <Image src='' alt="" /> */}
                    </div>
                    </div>

                <div className="text-center w-[250px]">
                    <div className="font-bold text-lg text-black">Select any service</div>
                    <p className="text-[#9b9494b5] text-xs">Choose a service of your choice and purchase seamlessly.</p>
                </div>
                </div>
            </div>
        </section>

        {/* Footer section */}
        <FooterPage />
        </main>
    )

}