// depends 
import {Link} from 'react-router';

// comps 
import AboutSection from '../_layout/aboutSection';

// data 
import { about } from '../../assets/data/about';


export default function AboutUs() {

    return(
        <div 
            id="AboutUs"
            className="flex flex-col gap-y-32 pt-32 bg-linear-to-b from-primary-blue-800 from-10% to-80% to-primary-blue-900"
        >
            {about.map((item, index) => {
                
                let orient = index%2 !== 0
                
                {/* ! don't change the classes her for the fade, they have to be written this way */}
                function makeGradient () {
                    return orient 
                        ? '[mask-image:linear-gradient(to_left,white_90%,transparent_100%),linear-gradient(to_bottom,transparent_0%,white_15%,white_90%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]'
                        : '[mask-image:linear-gradient(to_right,white_90%,transparent_100%),linear-gradient(to_bottom,transparent_0%,white_15%,white_90%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]'
                }

                return (
                    <AboutSection
                        key={item.key}
                        item={item}
                        orient={index % 2 === 1}
                        makeGradient={makeGradient}
                    />
                )
            })}
        </div>
    )
}