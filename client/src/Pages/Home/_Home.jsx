// depends 

// comps 
import Header from "./header";
import AboutUs from "./aboutUs";
import Testimonials from "./testimonials";
import ServicesList from "./serviceList";
import Theater from "./theater";
import Affiliates from "./affiliates";
import Leads from "./leads";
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
            <Leads />
            <Affiliates />
        </div>
    )
}