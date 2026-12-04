// depends 
import { Link } from "react-router"

export default function ContactIndex() {

    return(
        <div id="ContatIndex">    
            <div className="bg-primary-blue-300 shadow-2xl shadow-white/10">

                <div className="flex items-center justify-between px-8 py-24 text-5xl bg-white/10">
                    <h1 className="font-bold text-shadow-black/50 text-shadow-xs">Contact Us</h1>
                </div>
                
                <div className="w-full h-auto p-8 grid grid-cols-1 gap-12">
                    
                        <Link
                            to="sales" 
                            className="group py-6 flex items-center gap-4 transition-all duration-300 ease-in-out"
                        >    
                            
                            <span className="h-8 w-1.5 rounded-full bg-white group-hover:bg-indigo-600 group-hover:h-10 shadow-[0_0_12px_var(--color-primary-blue-400)] transition-all duration-300" />
                            
                            
                            <h3 className="text-4xl font-bold tracking-tight text-white group-hover:translate-x-2 text-shadow-black/50 text-shadow-xs transition-all duration-300">
                                Contact Sales
                            </h3>

                            
                            <div className="h-px flex-1 bg-gradient-to-r from-white/25 via-white/10 to-transparent group-hover:from-white/70 group-hover:via-white/20 ml-2 transition-all duration-300" />

                            
                            <span className="text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                &#10095;
                            </span>
                        </Link>

                        <Link
                            to="support" 
                            className="group py-6 flex items-center gap-4 transition-all duration-300 ease-in-out"
                        >    
                            
                            <span className="h-8 w-1.5 rounded-full bg-white group-hover:bg-indigo-600 group-hover:h-10 shadow-[0_0_12px_var(--color-primary-blue-400)] transition-all duration-300" />
                            
                            
                            <h3 className="text-4xl font-bold tracking-tight text-white group-hover:translate-x-2 text-shadow-black/50 text-shadow-xs transition-all duration-300">
                                Contact Support
                            </h3>

                            
                            <div className="h-px flex-1 bg-gradient-to-r from-white/25 via-white/10 to-transparent group-hover:from-white/70 group-hover:via-white/20 ml-2 transition-all duration-300" />

                            
                            <span className="text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                &#10095;
                            </span>
                        </Link>

                        <Link
                            to="custom-network" 
                            className="group py-6 flex items-center gap-4 transition-all duration-300 ease-in-out"
                        >    
                            
                            <span className="h-8 w-1.5 rounded-full bg-white group-hover:bg-indigo-600 group-hover:h-10 shadow-[0_0_12px_var(--color-primary-blue-400)] transition-all duration-300" />
                            
                            
                            <h3 className="text-4xl font-bold tracking-tight text-white group-hover:translate-x-2 text-shadow-black/50 text-shadow-xs transition-all duration-300">
                                New Customer Network Customization
                            </h3>

                            
                            <div className="h-px flex-1 bg-gradient-to-r from-white/25 via-white/10 to-transparent group-hover:from-white/70 group-hover:via-white/20 ml-2 transition-all duration-300" />

                            
                            <span className="text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                &#10095;
                            </span>
                        </Link>
                    
                </div>
            </div>

        </div>
    )
};
