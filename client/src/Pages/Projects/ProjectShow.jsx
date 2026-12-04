// depends 
import { useParams, Navigate } from "react-router"

// data 
import { projects } from "../../assets/data/projects";
import { brands } from "../../assets/data/brands";
import { services } from "../../assets/data/services";

// comps 
import Slideshow from "../_layout/slideshow/slideshow";
import Leads from "../_layout/leads";

// util 
import toKebabCase from "../../utils/text/toKebabCase";
import kebabToTitleCase from "../../utils/text/kebabToTitleCase";
import { makeDateString } from "../../utils/text/makeDateString";


export default function ProjectShow () {

    // find project from url params
    let project = projects.find((item) => toKebabCase(item.title) === useParams().project_id);

    // Immediately redirect before rendering any content if not found
    if (!project) {
        return <Navigate to="/404" replace />;
    }
    
    // load brands for project
    let projectBrands = [];
    
    project.brands.map((item) => {
        projectBrands.push(brands.find((dataItem) => dataItem.key === item))
    })

    return (
        <div id="ProjectShow" className="bg-primary-blue-300">
            
            <div>
                <Slideshow />
            </div>

            <div className="px-12 py-24 flex items-center justify-around bg-primary-blue-700/50 shadow-primary-blue-700 shadow-2xl/50">

                <div className="flex flex-col gap-8">

                    <h4 className="text-5xl font-bold">{project.title}</h4>

                    <div className="pl-2 border-l-5 border-white w-3/4">
                        <div className="font-light text-xl">{project.subtitle}</div>
                        <div className="font-light text-xl">{project.location} | {makeDateString.month((project.date))}</div>
                    </div>

                    <div className="font-light leading-relaxed flex flex-col lg:flex-row justify-between items-start">
                        
                        <div className="max-w-1/2 flex flex-col gap-y-4">
                            <div className="font-bold text-lg">{project.summary}</div>
                            {project.content.map((item, index) => {
                                return <div key={`bullet_${index}`}>{item}</div>
                            })}
                        </div>

                        <div className="flex items-start justify-around gap-12 w-full max-w-1/2">
                            <div className="flex flex-col gap-y-1">
                                <div className="border-b-2 font-bold">Brands</div>

                                {projectBrands.map((item) => {
                                    return (
                                        <a
                                            key={`${item.key}_brand_listing`}
                                            href={item.path}
                                            target="_blank"
                                            rel="noopener referrer"
                                            className="page-link"
                                        >{item.name}</a>
                                    )
                                })}
                            </div>

                            <div className="flex flex-col gap-y-1">
                                <div className="border-b-2 font-bold">Services</div>
                                {project.tags.slice(1).map((item) => {
                                    return (
                                        <div key={`${item}_service_listing`}>{kebabToTitleCase(item)}</div>
                                    )
                                })}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div>
                <Leads />
            </div>

        </div>
    )
}