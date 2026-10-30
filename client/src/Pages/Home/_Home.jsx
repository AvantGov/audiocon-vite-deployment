// depends 

// comps 
import Header from "./header";
import AboutUs from "./aboutUs";
import Testimonials from "./testimonials";
import ServicesList from "./serviceList";
import Theater from "./theater";
import Affiliates from "./affiliates";


// css 

export default function Home() {

    return (
        <div id='Home'>
            <Header />
            <AboutUs />
            <ServicesList />
            <Testimonials />
            <Theater />
            {/* TODO: talk to kris about getting rid of POWR for socials */}
            <Affiliates />
        </div>
    )
}