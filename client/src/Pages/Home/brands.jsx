// data 
import {brands} from "../../assets/data/brands"

// utils 
import { shuffleArray } from "../../utils/shuffleArray"

export default function Brands () {

    function makeBackgroundStyle(icon) {
        return `bg-[url("${icon}")]`
    }


    return (
        <div 
            id="Brands"
            className="flex flex-col gap-y-12 px-12 py-32 h-auto bg-linear-to-b from-black from-1% to-primary-blue-400"
        >
            <div className="flex flex-col">
                <h1 className="text-4xl font-bold">Our Brands</h1>
                <div className="italic">We work with a constantly-growing list of vendors to offer products for end-to-end solutions that meet goals & budget alike. Distributed home or office audio, lighting control, surveillance systems, infrastructure prewire, networking, home theaters ... the list is just getting started.</div>    
            </div>   
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-x-24 gap-y-32 p-12">
                {shuffleArray(brands.filter((item) => item.homepage))
                    .slice(0,10)
                    .map((item, index) => {
                     
                        return (
                            <div key={item.key}>
                                <a 
                                    href={item.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="grayscale-100 opacity-50 hover:grayscale-0 hover:opacity-100 duration-200"
                                >
                                    <img
                                        src={item.icon} 
                                        className="w-full max-w-40 h-40 mx-auto my-auto" 
                                    />
                                </a>
                            </div>
                        )
                })}
            </div>

        </div>
    )
}
