// depends 

// comps 
import SiteMap from "./siteMap";
import Copyright from "./copyright";
import ContactInfoContainer from "./contactInfoContainer";


export default function Footer() {

    return(
        <div id="Footer" className=" px-8 bg-linear-to-b from-primary-blue-900 from-1% to-100% to-primary-blue-600">
            <ContactInfoContainer />
            <SiteMap />
            <Copyright />
        </div>
    )
};