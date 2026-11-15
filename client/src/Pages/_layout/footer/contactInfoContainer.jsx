// depends
import { Link } from "react-router";

// classes
import LinkData from "../../../Models/LinkData"

// assets 
import phone from '../../../assets/icons/phone.svg';
import email from '../../../assets/icons/mail.svg';
import map from '../../../assets/icons/map.svg';

// css 

export default function ContactInfoContainer() {

    const links = [
        new LinkData('contact_phone', '608-335-0556', 'tel:6083350556', [], phone),
        new LinkData('contact_email', 'info@audiocontractorsllc.com', 'mailto:info@audiocontractorsllc.com', [], email),
        new LinkData('contact_map', '1015 N Main Street', 'https://maps.app.goo.gl/G42e3jg9izEvU5Gm6', [], map),
    ];

    return (
        <div id="ContactInfoContainer" className="flex flex-col py-10 xl:flex-row">
            <div className="w-full mb-8 text-center xl:w-1/2 xl:text-start">
                <p className="font-bold text-3xl sm:mb-2">Get In Touch</p>
                <p className="italic">Our typical office hours are 8:00a-4:00p, Monday through Friday with weekends available by appointment.</p>
            </div>
            <div className="w-full flex flex-col justify-around items-center md:flex-row xl:w-1/2">
                {links.map((item) => {
                    return(
                        <a key={item.key} href={item.url} target="_blank" rel="noopenner noreferrer" className="flex flex-col items-center justify-around p-4 font-bold hover:underline transition duration-150">
                            <img src={item.icon} className="w-8" />
                            <p>{item.display}</p>
                        </a>
                    )
                })}
            </div>
        </div>
    )
}