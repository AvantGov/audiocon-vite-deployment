// depends 
import { useParams } from "react-router";

// css

export default function ServicesShow() {

    const category = useParams().category;
    

    return (
        <div>I am the services show, your category is: { category } </div>
    )
};