// depends 

// css 

// utils 
import changeTheater from "../../utils/helpers/changeTheater"

export default function Theater() {

    return(
        <div id="Theater" className="w-full h-full flex flex-col-reverse py-24 bg-linear-to-b from-primary-blue-400 to-contrast-pink-500 px-16">
                <div className="w-full h-full shadow-2xl shadow-black/70">
                    <div className="w-full h-64 md:h-100 lg:h-150 border-4 border-gray-500 shadow-2xl/50 shadow-gray-300">
                        <iframe 
                            id="theater_iframe"
                            width="100%" 
                            height="100%" 
                            src="https://www.youtube.com/embed/MVxXqWTBjWA?si=vOYY2-k6i-C54yQG" 
                            title="YouTube video player"  
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            referrerPolicy="strict-origin-when-cross-origin" 
                            allowFullScreen
                        />
                    </div>
                    <div className="w-full h-full flex-col lg:flex-row bg-black text-white">
                        <button className="w-full md:w-1/3 h-25 lg:h-30 text-center text-2xl p-8 font-extrabold transition duration-250 hover:bg-white/40" onClick={() => changeTheater('https://www.youtube.com/embed/q8GV7dTVsEU')}>Control4</button>
                        <button className="w-full md:w-1/3 h-25 lg:h-30 text-center text-2xl p-8 font-extrabold transition duration-250 hover:bg-white/40" onClick={() => changeTheater('https://www.youtube.com/embed/MVxXqWTBjWA')}>Q-SYS</button>
                        <button className="w-full md:w-1/3 h-25 lg:h-30 text-center text-2xl p-8 font-extrabold transition duration-250 hover:bg-white/40" onClick={() => changeTheater('https://www.youtube.com/embed/pG9l4oTjN5Y')}>Danley</button>
                    </div>    
                </div>
                <div className='h-75 flex flex-col justify-center'>
                    <h3 className='text-6xl font-bold text-contrast-pink-500 text-center lg:text-start'>Our Partners</h3>
                    <p className="italic mt-6 text-lg/6 text-white/80 w-full lg:w-3/4 text-center lg:text-start">Check out curated content from our brand partners</p>
                </div>
        </div>
    )
}

// 