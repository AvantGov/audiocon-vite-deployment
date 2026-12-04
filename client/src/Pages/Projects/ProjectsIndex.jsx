// data 
import { projects } from "../../assets/data/projects";
import { categories } from "../../assets/data/categories";
import { services } from "../../assets/data/services";

// depends 
import { Link } from "react-router";

// utils 
import toKebabCase from "../../utils/text/toKebabCase";
import { makeDateString } from "../../utils/text/makeDateString";

export default function ProjectsIndex () {

    const categoryList = categories.map((item) => {
        return item.name;
    }).sort((a, b) => a.localeCompare(b)); // TODO: probably remove the sort when i have things finalized


    return (
        <div id="ProjectsIndex" className="bg-primary-blue-300">

                <div className="p-12 flex flex-col gap-4 bg-white/20 shadow-2xl shadow-white/10"> 
                    <h3 className="font-bold text-5xl text-shadow-black/50 text-shadow-xs">Projects</h3>
                    <div className="italic text-shadow-black/50 text-shadow-xs">this is where some of the content about the projects will go where we want the project stuff to be talked about in the product page wow how about that?</div>
                </div>

                <div>
                    {categoryList.map((category) => {
                        let list = projects.filter((project) => {
                            return new Set(project.tags).has(toKebabCase(category))
                        });

                        return (
                            <div 
                                key={category}
                                className=""
                            >
                                <div className="px-12 pt-12 pb-6 flex items-center gap-4">
                                    
                                    <span className="h-8 w-1.5 rounded-full bg-white shadow-[0_0_12px_var(--color-primary-blue-400)]" />
                                    
                                    <h3 className="text-4xl font-bold tracking-tight text-white text-shadow-black/50 text-shadow-xs">
                                        {category}
                                    </h3>

                                    <span className="px-3 py-0.5 text-sm font-medium text-white/80 bg-white/10 border border-white/15 rounded-full backdrop-blur-md">
                                        {list.length}
                                    </span>

                                    <div className="h-px flex-1 bg-gradient-to-r from-white/25 via-white/10 to-transparent ml-2" />
                                </div>

                                <div className="p-6 flex flex-nowrap gap-x-12 overflow-x-scroll scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                                    {list.map((item) => {
                                        return(
                                            <Link
                                                to={toKebabCase(item.title)}
                                                key={item.key}
                                            >
                                                <div 
                                                    style={{backgroundImage: `url('${item.hero}')`}}
                                                    className={`bg-cover group w-125 h-125 flex flex-col justify-between rounded-2xl hover:scale-105 duration-500 overflow-hidden`}
                                                >
                                                    {/* empty div forces content down don't delete */}
                                                    <div></div>
                                                    <div className="backdrop-blur-xl w-full p-8 rounded-b-2xl group-hover:scale-105 duration-500">
                                                        <h4 className="text-2xl font-bold">{item.title}</h4>
                                                        <div className="">{makeDateString.month(item.date)} | {item.location}</div>
                                                        <div className="font-light text-right group-hover:text-primary-blue-400 duration-500">View This Project &#x2192;</div>
                                                    </div>
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        )

                    })}
                </div>

        </div>
    )
};

{/* <div className="py-4 p-12 flex flex-col gap-16 w-2/3">
    <div>
        <h4 className="text-2xl font-bold">{item.title}</h4>
        <div className="">{makeDateString.month(item.date)} | {item.location}</div>
    </div>
    <div className="">{item.summary}</div>
    <Link 
        to={toKebabCase(item.title)}
        className="hover:underline text-right"
    >View This Project &#x2192;</Link>
</div>
<div className="overflow-hidden w-1/3">
<img 
    src={item.hero}
    className="object-cover group-hover:scale-110 duration-500"
/>
</div> */}