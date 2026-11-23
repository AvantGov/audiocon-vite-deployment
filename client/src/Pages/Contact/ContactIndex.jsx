// depends 
import { Link } from "react-router"

export default function ContactIndex() {

    return(
        <div id="ContatIndex">    
            <div className="bg-white/10 shadow-2xl shadow-white/10">
                
                <div 
                    style={{backgroundImage: `url(/hero.jpg)`}}
                    className="h-100 bg-black/85 bg-center bg-cover bg-blend-overlay flex flex-col justify-center items-start px-4 font-bold text-3xl lg:px-36"
                >
                    <p className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80 backdrop-blur-md bg-white/5 p-8 rounded-xl ">Something about how the company will strive to deliver good serivce and how if we need more contact info it's listed below? hoenstly just trying to fill the space a little bit here.</p>
                </div>

                <div className="flex items-center justify-between px-12 py-24 text-5xl">
                    <h1 className="font-bold">Contact Us</h1>
                    <div className="rotate-90">&#10095;</div>
                </div>
                
                <div className="pb-12">
                    <div className="flex flex-col">
                        <Link
                            to='sales' 
                            className="group flex item-center justify-between text-3xl p-12 hover:bg-white/10 duration-500"
                        >
                            <span className="group-hover:underline">Contact Sales</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                        <Link
                            to='support' 
                            className="group flex item-center justify-between text-3xl p-12 hover:bg-white/10 duration-500"
                        >
                            <span className="group-hover:underline">Contact Support</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                        <Link
                            to='custom-network' 
                            className="group flex item-center justify-between text-3xl p-12 hover:bg-white/10 duration-500"
                        >
                            <span className="group-hover:underline">New Customer Network Customization</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    )
};
