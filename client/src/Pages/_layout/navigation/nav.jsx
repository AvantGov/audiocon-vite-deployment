// depends 
import LinkData from "../../../Models/LinkData";
import { Link } from "react-router";

// assets 
import logo from '../../../assets/img/audio-contractors-new-logo-with-llc-no-tag-line.svg'

// css 

export default function Nav() {

    const nav_links = [
        new LinkData('navlink_projects','Projects', '/projects'),
        new LinkData('navlink_service','Services', '/services'),
        new LinkData('navlink_brands','Brands', '/brands'),
        new LinkData('navlink_contact','Contact', '/contact'),
        // new LinkData('navlink_careers','Careers', '/careers')
    ];

    return(
        <div id="Nav" className="sticky top-0 z-50 w-full h-full flex items-center justify-between lg:justify-around p-4 bg-black/50 shadow-2xl shadow-white/10 backdrop-blur-3xl">
            <div className="w-125 h-full">
                <Link to='/'>
                    <img src={logo} className=" h-12 w-75 lg:w-125 object-contain object-center hover:object-fill transition-all duration-300 ease-in-out hover:scale-105" />
                </Link>
            </div>
            <div className="w-4/5 justify-around items-center hidden lg:flex">
                { nav_links.map((item) => {
                    return(
                        <Link 
                            key={item.key} 
                            to={item.url}
                            className="font-bold text-xl transition-discrete transition duration-300 hover:text-primary-blue-400 hover:scale-105 hover:underline"
                        >{item.display}</Link>
                    )
                })}
            </div>
            <div className="w-1/6 md:w-1/12 flex-col items-center justify-between lg:hidden">
                <div className="border w-full sm:w-4/5 h-2 bg-white rounded-2xl my-4"></div>
                <div className="border w-full sm:w-4/5 h-2 bg-white rounded-2xl my-4"></div>
                <div className="border w-full sm:w-4/5 h-2 bg-white rounded-2xl my-4"></div>
            </div>
        </div>
    )
};