import { Link } from "react-router";

export default function TOBIndex () {

    return (
        <div 
            id="TOBIndex"
            className="min-h-screen bg-cover"
            style={{backgroundImage: `url(/hero.jpg)`}}
        >
            <div className="min-h-screen backdrop-blur-xl flex flex-col gap-8 items-center justify-center">
                <h3 className="font-bold text-5xl text-nowrap">Thank you for your interest in Audio Contractors</h3>
                <div className="text-xl">At this time, our Tim O'brien section of the website it under maintenance and will return soon.</div>
                <Link 
                    to='/'
                    className="py-4 px-8 rounded-4xl bg-primary-blue-500 font-bold text-xl hover:bg-transparent duration-300 hover:border-primary-blue-500 border-2 border-transparent hover:text-primary-blue-500"
                >&#x2039; Homepage</Link>
            </div>
        </div>
    )
};