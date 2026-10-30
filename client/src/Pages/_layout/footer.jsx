// depends 

// comps 
import SiteMap from "./siteMap";
import Copyright from "./copyright";
import ContactInfoContainer from "./contactInfoContainer";


export default function Footer() {

    return(
        <div id="Footer" className=" px-8 bg-linear-to-b from-contrast-pink-700 from-0 to-primary-blue-600">
            <ContactInfoContainer />
            <SiteMap />
            <Copyright />
        </div>
    )
};