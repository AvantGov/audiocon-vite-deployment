// depends 
import {Link} from 'react-router';

// css 

export default function ServicesList() {

    return(
        <div id="ServicesList" className='w-full h-full grid grid-cols-1 lg:grid-cols-2 py-12 shadow-2xl shadow-black'>
            <div className='h-75 px-12 flex flex-col justify-center'>
                <h3 className='text-4xl font-bold text-blue-300 text-center lg:text-start'>Services</h3>
                <p className="italic mt-6 text-sm/6 text-white/80 w-full lg:w-3/4 text-center lg:text-start">We work with a constantly-growing list of vendors to offer products for end-to-end solutions that meet goals & budget alike. Distributed home or office audio, lighting control, surveillance systems, infrastructure prewire, networking, home theaters ... the list is just getting started.</p>
            </div>
            <div className='h-full flex flex-col items-center justify-between'>
                <Link className="h-25 lg:h-1/3 w-full flex items-center justify-center transition duration-250 text-3xl font-bold rounded-l-full hover:text-black hover:underline hover:bg-blue-400 hover:shadow-2xl/50 hover:shadow-contrast-pink-400/10" to='/services/residential'>Residential</Link>
                <Link className="h-25 lg:h-1/3 w-full flex items-center justify-center transition duration-250 text-3xl font-bold rounded-l-full hover:text-black hover:underline hover:bg-blue-400 hover:shadow-2xl/50 hover:shadow-contrast-pink-400/10" to='/services/commercial'>Commercial</Link>
                <Link className="h-25 lg:h-1/3 w-full flex items-center justify-center transition duration-250 text-3xl font-bold rounded-l-full hover:text-black hover:underline hover:bg-blue-400 hover:shadow-2xl/50 hover:shadow-contrast-pink-400/10" to='/services/brands'>Our Brands</Link>
            </div>
        </div>
    )
}