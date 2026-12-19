// styles 
import { LEAD_DARK, LEAD_LIGHT, LEAD_IMAGE_DARK, LEAD_IMAGE_LIGHT, LEAD_DEFAULT } from "../../CSS/_layout/leadStyles";

export default function Leads (props) {
                              
    let style;

    switch(props?.props?.style) {
        case 'light':
            style = LEAD_LIGHT;
            break;

        case 'dark':
            style = LEAD_DARK;
            break;

        case 'light-image':
            style = LEAD_IMAGE_LIGHT;
            break;

        case 'dark-image':
            style = LEAD_IMAGE_DARK;
            break;

        default:
            style = LEAD_DEFAULT;
            break;
    }

    return(
       <div id="Leads" className={`w-full px-8 py-32 gap-8 flex flex-col items-center ${style.background} ${style.text}`}>
            <div className="w-3/4">
                <div className="font-bold text-3xl">Get In Touch</div>
                <div className="w-3/4 italic">This is something to say in the space where you say something that makes the customer want to reach out to the bsuiness to the message.</div>
            </div>
            <form
                className="w-full lg:w-3/4 grid grid-cols-2 gap-4"
            >
                <div className="flex flex-col">
                    <label htmlFor="Name" className="font-bold">Name</label>
                    <input 
                        name="name" 
                        type="text"
                        className="form-text" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="business_name" className="font-bold">Business Name</label>
                    <input 
                        name="business_name" 
                        type="text"
                        className="form-text" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="phone" className="font-bold">Phone</label>
                    <input 
                        name="phone" 
                        type="phone"
                        className="form-text" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="email" className="font-bold">Email</label>
                    <input 
                        name="email" 
                        type="email"
                        className="form-text" 
                    />
                </div>
                {/* TODO: will need to update these offerings once i have the upated spreadsheet fom kris */}
                <div className="flex flex-col">
                    <label htmlFor="service" className="font-bold">Service Area</label>
                    <select name="service" className="form-select">
                        <option value="">--Please choose an option--</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="hamster">Hamster</option>
                        <option value="parrot">Parrot</option>
                        <option value="spider">Spider</option>
                        <option value="goldfish">Goldfish</option>
                    </select>
                </div>
                <div className="flex flex-col col-span-2">
                    <label htmlFor="description" className="font-bold">Description</label>
                    <textarea
                        name="description" 
                        className="form-textarea" 
                    />
                </div>

                <button type="submit" className={`btn text-xl col-span-2 w-full md:w-1/3 p-4 mt-4 ${style.button} ${style.buttonText}`}>Submit</button>
            </form>
        </div>
    )
}