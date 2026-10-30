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
            <Affiliates />
        </div>
    )
}