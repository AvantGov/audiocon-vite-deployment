// depends 

// comps 
import Header from "./header";
import AboutUs from "./aboutUs";
import Testimonials from "./testimonials";
import ServicesList from "./serviceList";
import Affiliates from "./affiliates";
import Leads from "../_layout/leads";
import Carousel from "./carousel";
import Brands from "./brands";

// css 

export default function Home() {

    return (
        <div id='Home'>
            <Header />
            <AboutUs />
            <Testimonials />
            <Carousel />
            {/* TODO: a picture element in here */}
            <ServicesList />
            {/* <Theater /> */}
            {/* TODO: talk to kris about getting rid of POWR for socials */}
            <Brands />
            <Leads props={{background: 'bg-primary-blue-400', color: 'white', text: 'primary-blue-400'}} /> 
            {/* TODO: make a better deafult here, this one isn't working right */}
            {/* can provide this a color props={{color: 'contrast-pink-600'}} */}
            <Affiliates />
        </div>
    )
}