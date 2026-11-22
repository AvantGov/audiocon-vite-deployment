// depends 
import { Link } from "react-router"

export default function NotFound () {

    return (
        <div 
            id="NotFound"
            className="min-h-screen bg-cover"
            style={{backgroundImage: `url(/hero.jpg)`}}
        >
            <div className="min-h-screen backdrop-blur-xl flex flex-col gap-8 items-center justify-center">
                <i className="fa-solid fa-house-circle-exclamation text-5xl"></i>
                <h3 className="font-bold text-5xl text-nowrap">Page Not Found</h3>
                <Link 
                    to='/'
                    className="py-4 px-8 rounded-4xl bg-primary-blue-500 font-bold text-xl hover:bg-transparent duration-300 hover:border-primary-blue-500 border-2 border-transparent hover:text-primary-blue-500"
                >&#x2039; Homepage</Link>
            </div>
        </div>
    )
};
