// depends 

import Leads from "../_layout/leads";

// css 

export default function ContactSales() {

    return(
        <div id="ContactSales">
            <div id="ContactSales" className={`w-full px-8 py-32 gap-8 flex flex-col items-center bg-black text-white`}>
                <div className="w-3/4">
                    <div className="font-bold text-3xl">Get In Touch</div>
                    <div className="italic">This is something to say in the space where you say something that makes the customer want to reach out to the bsuiness to the message.</div>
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
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="service" className="font-bold">Service Area</label>
                        <select name="service" className="form-select appearance-none">
                            <option className="text-black" value="audio">Audio Not Working</option>
                            <option className="text-black" value="video">Video Not Working</option>
                            <option className="text-black" value="internet">Internet Connection Not Working / Poor Performance</option>
                            <option className="text-black" value="device_failure">Device Failure / Not Powering On</option>
                            <option className="text-black" value="automation">Home or Office Automation Not Working</option>
                            <option className="text-black" value="new_device">Purchased New Device, New Help Integrating</option>
                            <option className="text-black" value="other">Other, Please Describe Issue Below</option>
                        </select>
                    </div>
                    <div className="flex flex-col col-span-2">
                        <label htmlFor="description" className="font-bold">Description</label>
                        <textarea 
                            name="description"
                            className="form-textarea" 
                        />
                    </div>

                    <button type="submit" className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-black hover:bg-black hover:text-white duration-300 border-2 border-transparent hover:border-white">Submit</button>
                </form>
            </div>
        </div>
    )
};
