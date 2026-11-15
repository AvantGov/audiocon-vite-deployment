// depends 
import { Link } from "react-router";

// classes 
import SiteMapData from "../../../Models/SiteMapData";

// css 

export default function SiteMap() {
    const sitemap = [
        new SiteMapData('sitemap_home', 'Home','/'),
        new SiteMapData('sitemap_team', 'Our Team','/team'),
        new SiteMapData('sitemap_careers', 'Careers','/careers'),
        new SiteMapData('sitemap_brands', 'Brands','/brands'),
        new SiteMapData('sitemap_projects', 'Projects', '/projects'),
        new SiteMapData('sitemap_contact', 'Contact Us','/contact', [
            new SiteMapData('sitemap_contact_sales', 'Contact Sales', '/contact/sales'),
            new SiteMapData('sitemap_contact_support', 'Contact Support', '/contact/support'),
            new SiteMapData('sitemap_custom_network', 'Network Customization', '/contact/custom-network'),
        ]),
        new SiteMapData('sitemap_services', 'Services','/services', [
            new SiteMapData('sitemap_resi_services', 'Residential Services', '/services/residential'), 
            new SiteMapData('sitemap_comm_services', 'Commercial Services', '/services/commercial'),
            new SiteMapData('sitemap_home_technology', 'Home Technology', '/services/home-technology'),
            new SiteMapData('sitemap_home_theater', 'Home Theaters', '/services/home-theater'),
        ]),
        // new SiteMapData('sitemap_payment', 'Pay Online','/payment'),
        // new SiteMapData('sitemap_tob', 'Tim O\'Brien Homes', '/TOB', [
        //     new SiteMapData('sitemap_tobwifi', 'Home Wifi Guide','/payment'),
        //     new SiteMapData('sitemap_toblutron', 'Lutron Guide','/payment'),
        //     new SiteMapData('sitemap_tobring', 'Ring Doorbell Guide','/payment')
        // ]),
    ];

    return(
        <div id="SiteMap" className="py-6 flex flex-wrap justify-start border-t border-dashed border-white/35">
            {sitemap.map((item) => {

                if (item.children.length !== 0) {
                    return( 
                        <div key={item.key} className="w-100 my-4 xl:my-8">
                            <Link key={item.key} to={item.url} className="p-2 w-100 h-full text-2xl font-bold hover:text-contrast-pink-500 transition duration-150">{item.display}</Link>
                            <div className="flex flex-wrap flex-col px-2">
                                {item.children.map((item) => {
                                    return <Link key={item.key} to={item.url} className="hover:text-contrast-pink-500 transition duration-150 px-0.5">{item.display}</Link>
                                })}
                            </div>
                        </div>
                    ) 
                } else {
                    return <div key={item.key} className="px-2 w-100 h-full xl:my-8">
                        <Link to={item.url} className="text-2xl font-bold hover:text-contrast-pink-500 transition duration-150">{item.display}</Link>
                    </div>
                }

            })}
        </div>
    )
};