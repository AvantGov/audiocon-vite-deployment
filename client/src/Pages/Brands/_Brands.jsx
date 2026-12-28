// data 
import { brands } from "../../assets/data/brands"

// comps 
import FeaturedBrandContainer from "../_layout/brands/featuredBrandContainer";
import Leads from "../_layout/leads";

// utils 
import { shuffleArray } from "../../utils/shuffleArray";
import { uppercaseAlphabet } from "../../utils/alphabet";

export default function Brands() {

    const featured = brands.filter((item) => item.featured);

    const list = brands.sort((a,b) => a < b); 


    return (
        <div 
            id='Brands'
            className="flex flex-col gap-y-8 bg-primary-blue-900"    
        >
            <div className="flex flex-col gap-y-4 p-12 bg-black/50">
                <h1 className="text-5xl font-bold text-center">Our Brands</h1>
            </div>
            
            <div className="p-12">
                <FeaturedBrandContainer props={shuffleArray(featured)} />
            </div>

            <div className="flex flex-col gap-12 p-12">
                {uppercaseAlphabet.map((letter) => {
                    const letterBrands = list.filter((item) => item.name[0] === letter)

                    if (letterBrands.length > 0) {
                        return (
                            <div key={`${letter}_container`}>
                                <div className="font-bold text-5xl border-b-2 pb-4 text-shadow-black/50 text-shadow-xs">{letter}</div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-8 text-xl font-light">
                                    {letterBrands.map((item) => {
                                        return (
                                            <a
                                                key={item.key}
                                                href={item.path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="page-link"
                                            >{item.name}</a>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    }

                })}
            </div>

            <Leads />

        </div>
    )
}
