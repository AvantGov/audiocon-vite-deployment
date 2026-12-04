// depends 
// data 
import { categories } from '../../assets/data/categories';

// comps
import {Link} from 'react-router';

// utils
import toKebabCase from '../../utils/text/toKebabCase';


export default function CategoryIndex() {

    return(
        <div id="CategoryIndex" className='w-full h-full flex flex-col bg-primary-blue-300'>
            
            <div className='w-full p-8 flex flex-col items-center justify-center bg-white/20 shadow-2xl shadow-white/10'>
            
                <h3 className='text-6xl font-bold text-white text-center text-shadow-black/50 text-shadow-xs'>Our Services</h3>
                        
            </div>
            
            <div className='w-full h-auto p-16 grid grid-cols-1 lg:grid-cols-2 gap-12'>

                {categories.map((item, index) => {

                    return (
                        <Link 
                            to={`${toKebabCase(item.name)}`}
                            key={item.key}
                            className='group'
                        >
                            <div 
                                style={{backgroundImage: `url(${item.image})`}}
                                className='h-100 bg-white/50 bg-center bg-cover group-hover:rotate-y-180 duration-1000 rounded-2xl transform-3d'
                            >
                                <div className='w-full h-full bg-primary-black/10 group-hover:bg-black/30 group-hover:backdrop-blur-lg backdrop-blur-xs flex flex-col gap-12 px-24 pt-28 pb-24 items-center justify-center duration-1000 rounded-3xl'>
                                    {/* <img 
                                        src={item.icon}
                                        className='w-8 h-8 group-hover:rotate-y-180 duration-1000'
                                    /> */}
                                    <div className='text-4xl font-bold group-hover:rotate-y-180 duration-1000 text-shadow-black/50 text-shadow-xs'>{item.name}</div>
                                    <div className='opacity-0 group-hover:opacity-100 group-hover:rotate-y-180 duration-1000 text-center text-shadow-black/50 text-shadow-xs'>{item.description}</div>
                                </div>
                            </div>
                        </Link>
                    );
                })}

            </div>
        </div>
    )
}