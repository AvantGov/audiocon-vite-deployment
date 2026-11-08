// depends 
import { useState } from "react"


export default function ContactSupport() {
    const [showContainer, setShowContainer] = useState(false);

    return(
        <div id="ContactSupport" className="px-8 py-32 gap-8 flex flex-col items-center">
            <div className="w-3/4">
                <div className="font-bold text-3xl">Let Us Help</div>
                <div className="my-4 italic">This is something to say in the space where you say something that makes the customer want to reach out to the bsuiness to the message.</div>
            </div>
            <form
                className="w-full lg:w-3/4 grid grid-cols-2 gap-8"
            >
                <div className="grid grid-cols-2 gap-4 col-span-4">
                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="Name" className="font-bold">Name</label>
                        <input 
                            name="name" 
                            type="text"
                            className="form-text" 
                        />
                        <div className="my-4 flex gap-2 items-center">
                            <input
                                id="commercial_customer"
                                type="checkbox"
                                checked={showContainer}
                                onChange={(e) => setShowContainer(e.target.checked)}
                                aria-expanded={showContainer}
                                aria-controls="extra-info-container"
                                className="w-4 h-4 rounded"
                            />
                            <label htmlhtmlhtmlFor="commercial_customer" className="select-none font-bold">I Am Reaching Out on Behalf of a Business</label>
                        </div>
                    </div>

                    {showContainer && (
                        <div 
                            id="extra-info-container"
                            role="region"
                            aria-labelledby="commercial_customer"
                            className="flex flex-col gap-y-2"
                        >
                            <label htmlhtmlFor="business_name" className="font-bold">Business Name</label>
                            <input 
                                name="business_name" 
                                type="text"
                                className="form-text" 
                            />
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4 col-span-4">
                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="phone" className="font-bold">Phone</label>
                        <input 
                            name="phone" 
                            type="phone"
                            className="form-text" 
                        />
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="email" className="font-bold">Email</label>
                        <input 
                            name="email" 
                            type="email"
                            className="form-text" 
                        />
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="location" className="font-bold">Location <span className="font-light">- City, State</span></label>
                        <input 
                            name="location" 
                            type="text"
                            className="form-text" 
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 col-span-4">
                    {/* TODO: there might be something wrong with the border here it's not applying at the right thickness  */}
                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="issue_type" className="font-bold">Issue Type</label>
                        <select name="issue_type" className="form-select appearance-none">
                            <option className="text-black" value="audio">Audio Not Working</option>
                            <option className="text-black" value="video">Video Not Working</option>
                            <option className="text-black" value="internet">Internet Connection Not Working / Poor Performance</option>
                            <option className="text-black" value="device_failure">Device Failure / Not Powering On</option>
                            <option className="text-black" value="automation">Home or Office Automation Not Working</option>
                            <option className="text-black" value="new_device">Purchased New Device, New Help Integrating</option>
                            <option className="text-black" value="other">Other, Please Describe Issue Below</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlFor="purchase" className="font-bold">Did You Purchase This Equipment From Audio Contractors?</label>
                        <select name="purchase" className="form-select appearance-none">
                            <option className="text-black" value="yes">Yes</option>
                            <option className="text-black" value="no">No</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-y-2">
                        <label htmlhtmlhtmlFor="purchase_date" className="font-bold">Date Of Installation or Purchase <span className="font-light">- Month, Year</span></label>
                        <input
                            name="purchase_date"
                            type="month"
                            className="form-text"
                        />
                    </div>
                </div>

                <div className="flex flex-col col-span-4">
                    <label htmlhtmlFor="description" className="font-bold">Description</label>
                    <textarea 
                        name="description" 
                        className="form-textarea" 
                    />
                </div>


                <button type="submit" className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-black hover:bg-black hover:text-white duration-300 border-2 border-transparent hover:border-white">Submit</button>
            </form>
        </div>
    )
};
