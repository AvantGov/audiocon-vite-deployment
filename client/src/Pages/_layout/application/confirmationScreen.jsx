import { Link } from "react-router";

// classes 
import ConfirmationScreenData from "../../../Models/components/confirmationScreenData";

// Shared cloud shape; position, size and speed come from className
function Cloud({ className = '' }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 762 331"
            aria-hidden="true"
            className={`absolute top-1/5 right-0 animate-cloud-drift ${className}`}
        >
            <path
                fill="#FFFFFF"
                d="M715.394,228h-16.595c0.79-5.219,1.201-10.562,1.201-16c0-58.542-47.458-106-106-106
                c-8.198,0-16.178,0.932-23.841,2.693C548.279,45.434,488.199,0,417.5,0c-84.827,0-154.374,65.401-160.98,148.529
                C245.15,143.684,232.639,141,219.5,141c-49.667,0-90.381,38.315-94.204,87H46.607C20.866,228,0,251.058,0,279.5
                S20.866,331,46.607,331h668.787C741.133,331,762,307.942,762,279.5S741.133,228,715.394,228z"
            />
        </svg>
    );
}

function Plane() {
    return (
        <div className="w-1/2 h-full my-[5%] pt-[1%] pb-[11.85%]">
            <div className="w-full h-full">
                {/* bobs up and down */}
                <div className="relative z-[3] w-[200px] mx-auto animate-plane-scope">
                    {/* tilts */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1131.53 379.304"
                        aria-hidden="true"
                        className="block w-full max-w-full h-[60px] animate-plane-soar"
                    >
                        <polygon
                            fill="#80BCD8"
                            points="72.008,0 274.113,140.173 274.113,301.804 390.796,221.102 601.682,367.302 1131.53,0.223"
                        />
                        <polygon
                            fill="#0B72B6"
                            points="1131.53,0.223 274.113,140.173 274.113,301.804 390.796,221.102"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}

// Shown when a form doesn't pass a value for a field (e.g. <ConfirmationScreen /> with no data)
const DEFAULTS = Object.freeze({
    title: 'Thank You For Choosing Audio Contractors',
    subtext: 'We look forward to creating an ideal audio visual solution suited uniquely to your needs.',
    next_path_copy: 'Explore More Something',
    next_path: '/',
});

// Usage: <ConfirmationScreen data={new ConfirmationScreenData({ title, subtext, next_path_copy, next_path })} />
export default function ConfirmationScreen({ data = new ConfirmationScreenData() }) {

    const title = data.title || DEFAULTS.title;
    const subtext = data.subtext || DEFAULTS.subtext;
    const nextPathCopy = data.next_path_copy || DEFAULTS.next_path_copy;
    const nextPath = data.next_path || DEFAULTS.next_path;

    return (
        <div
            id="ConfirmationScreen"
            className="flex flex-col justify-between items-center"
        >
            
            <div className="h-screen flex items-center w-full bg-linear-to-b from-primary-blue-800 from-1% to-primary-blue-900">
                
                <div className="w-1/3 p-12">

                    <div className="p-8 flex flex-col space-y-8 bg-[rgba(15, 17, 21, 0.75)] shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-75 border border-white/10 rounded-xl">
                        
                        <p className="text-5xl font-bold">{title}</p>
                        <p className="italic text-xl">{subtext}</p>
                        
                        <Link
                            to={nextPath}
                            className="text-white font-bold hover:scale-105 duration-200 text-right"
                        >
                            {nextPathCopy} &#x2192;
                        </Link>

                    </div>

                </div>
                
                
                <div className="relative w-2/3 overflow-hidden translate-z-0 py-[9%] pr-[9%] pl-[20%]">
                    <Cloud className="w-37.5 mr-50 [animation-duration:9.2s]" />
                    <Plane />
                    <Cloud className="w-75 z-1 [animation-duration:20.5s]" />
                </div>
            
            </div>

        </div>
    );
}
