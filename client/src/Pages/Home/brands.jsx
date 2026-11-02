// data 
import {brands} from "../../assets/data/brands"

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
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-24 gap-y-32 p-12">
                {brands
                    .filter((item) => item.icon !== '')
                    .map((item, index) => {
                     
                        return (
                            <div key={item.key}>
                                <a 
                                    href={item.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-y-8 grayscale-100 opacity-50 hover:grayscale-0 hover:opacity-100 duration-200"
                                >
                                    <img
                                        src={item.icon} 
                                        className="w-12 h-12" 
                                    />
                                    <div className="font-bold text-xl">{item.name}</div>
                                </a>
                            </div>
                        )
                })}
            </div>

        </div>
    )
}