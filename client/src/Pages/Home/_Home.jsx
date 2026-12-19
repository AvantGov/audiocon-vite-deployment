// depends 

// comps 
import Header from "./header";
import AboutUs from "./aboutUs";
import ServicesList from "./serviceList";
import Affiliates from "./affiliates";
import Leads from "../_layout/leads"; 
import Carousel from "./carousel";
import Brands from "./brands";


export default function Home() {

    return (
        <div id='Home'>
            <Header />
            {/* TODO: a picture element in here */}
            <AboutUs />
            <Carousel />
            <ServicesList />
            <Brands />
            <Leads /> 
            <Affiliates />
        </div>
    )
}