// depends 
import { Link, useParams } from "react-router"

export default function NotFound () {

    let destination = useParams()['*'];
    let content = '';

    switch (destination) {
        case 'payments':
            content = 'Payments is currently unavailable.'
        break;
        case 'tob':
            content = 'Tim O\'Brien information is currently unavailable.'
        break;
        default: 
            content = 'Page Not Found'
        break;
    }

    return (
        <div 
            id="NotFound"
            className="min-h-screen bg-cover"
            style={{backgroundImage: `url(/hero.jpg)`}}
        >
            <div className="min-h-screen backdrop-blur-xl flex flex-col gap-8 items-center justify-center">
                <i className="fa-solid fa-house-circle-exclamation text-5xl"></i>
                <h3 className="px-8 font-bold text-5xl text-wrap text-center">{content}</h3>
                {(destination === 'tob' || destination === 'payments') 
                    ? <p className="px-8 font-bold text-3xl text-wrap text-center">Please check back later.</p> 
                    : null
                }
                <Link 
                    to='/'
                    className="py-4 px-8 rounded-4xl bg-primary-blue-500 font-bold text-xl hover:bg-transparent duration-300 hover:border-primary-blue-500 border-2 border-transparent hover:text-primary-blue-500"
                >Return to Home Page</Link>
            </div>
        </div>
    )
};
