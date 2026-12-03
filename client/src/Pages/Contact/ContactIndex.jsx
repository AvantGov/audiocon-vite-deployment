// depends 
import { Link } from "react-router"

export default function ContactIndex() {

    return(
        <div id="ContatIndex">    
            <div className="bg-primary-blue-300 shadow-2xl shadow-white/10 ">

                <div className="flex items-center justify-between px-12 py-24 text-5xl bg-white/10">
                    <h1 className="font-bold text-shadow-black/50 text-shadow-xs">Contact Us</h1>
                </div>
                
                <div className="pb-12">
                    <div className="flex flex-col">
                        <Link
                            to='sales' 
                            className="group flex item-center justify-between text-3xl p-12 duration-500"
                        >
                            <span className="group-hover:underline text-shadow-black/50 text-shadow-xs">Contact Sales</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                        <Link
                            to='support' 
                            className="group flex item-center justify-between text-3xl p-12 duration-500"
                        >
                            <span className="group-hover:underline text-shadow-black/50 text-shadow-xs">Contact Support</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                        <Link
                            to='custom-network' 
                            className="group flex item-center justify-between text-3xl p-12 duration-500"
                        >
                            <span className="group-hover:underline text-shadow-black/50 text-shadow-xs">New Customer Network Customization</span>
                            <span className="opacity-0 group-hover:opacity-100 duration-500">&#10095;</span>
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    )
};
