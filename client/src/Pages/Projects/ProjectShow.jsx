// depends 
import { useParams } from "react-router"

// data 
import { projects } from "../../assets/data/projects"

// comps 
import Slideshow from "../_layout/slideshow";

// util 
import toKebabCase from "../../utils/text/toKebabCase";
import { makeDateString } from "../../utils/text/makeDateString";
import Leads from "../_layout/leads";


export default function ProjectShow () {

    let project = projects.find((item) => toKebabCase(item.title) === useParams().project_id);


    return (
        <div id="ProjectShow">
            
            <div>
                <Slideshow />
            </div>

            <div className="p-12 flex flex-col gap-8 bg-black">
                <h4 className="text-5xl font-bold">{project.title}</h4>
                <div className="pl-2 border-l-5 border-primary-blue-400 w-3/4">
                    <div className="font-light text-xl">{project.summary}</div>
                    <div className="font-light text-xl">{project.location} | {makeDateString.month((project.date))}</div>
                </div>
                <div className="w-1/2 font-light leading-relaxed flex flex-col gap-y-4">
                    {project.content.map((item, index) => {
                        return <div key={`bullet_${index}`}>{item}</div>
                    })}
                </div>
            </div>

            <div>
                <Leads />
            </div>

        </div>
    )
}