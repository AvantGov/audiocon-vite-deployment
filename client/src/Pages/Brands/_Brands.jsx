// data 
import { brands } from "../../assets/data/brands"

export default function Brands() {

    // TODO: figure out a good way to sort these alphabeticially by name
    const featured = brands.filter((item) => item.featured);
    const list = brands.filter((item) => !item.featured); 


    return (
        <div 
            id='Brands'
            className="p-12 bg-linear-to-b from-black from-1% to-primary-blue-400"    
        >
            <div className="flex flex-col gap-y-4">
                <h1 className="text-5xl font-bold text-center">Our Brands</h1>
                {/* <div className="text-xl italic">Something to say about the brands when the brands page is being viewed so cusotmers can learn about the brands that we brand</div> */}
            </div>
            <div className="grid grid-cols-3 m-12 mx-auto max-w-full rounded-2xl bg-white/30 shadow-2xl shadow-white/10">
                {featured.map((item, index) => {
                
                    function roundCorners () {
                        switch (index) {
                            case 0: 
                                return 'rounded-l-2xl';
                            case 1:
                                return ''
                            case 2: 
                                'rounded-r-2xl'
                        }
                    }

                    return (
                        <div 
                            key={item.key}
                            className={`group flex flex-col items-center justify-around gap-y-12 p-12 opacity-60 hover:opacity-100 hover:bg-white/30 duration-500 ${roundCorners()}`
                        }>
                            
                            <img 
                                src="/restart.svg"
                                alt="logo"
                                className="w-24 h-auto"
                            />
                            <div className="w-3/4 text-center flex flex-col gap-y-8">
                                <h3 className="text-5xl font-bold">{item.name}</h3>
                                <div className="font-bold">{item.description}</div>
                                <a 
                                    href={item.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold group-hover:text-primary-blue-400 duration-200"
                                >Learn More</a>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div>
                {list.map((item, index) => {
                    return (
                        <div
                            key={item.key}
                        >
                            {index}

                        </div>
                    )
                })}
            </div>

        </div>
    )
}