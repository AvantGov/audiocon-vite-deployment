// data 
import { brands } from "../../assets/data/brands"

// comps 
import FeaturedBrandContainer from "../_layout/featuredBrandContainer";

// utils 
import { shuffleArray } from "../../utils/shuffleArray";

export default function Brands() {

    const featured = brands.filter((item) => item.featured);

    const list = brands.sort((a,b) => a < b); 



    return (
        <div 
            id='Brands'
            className="flex flex-col gap-y-8 p-12 bg-linear-to-b from-black from-1% to-primary-blue-400"    
        >
            <div className="flex flex-col gap-y-4">
                <h1 className="text-5xl font-bold text-center">Our Brands</h1>
                {/* <div className="text-xl italic">Something to say about the brands when the brands page is being viewed so cusotmers can learn about the brands that we brand</div> */}
            </div>
            
            <div className="p-4">
                <FeaturedBrandContainer props={shuffleArray(featured)} />
            </div>

            <div>
                {list.map((item, index) => {
                    return (
                        <div
                            key={item.key}
                        >
                            {item.name}

                        </div>
                    )
                })}
            </div>

        </div>
    )
}
