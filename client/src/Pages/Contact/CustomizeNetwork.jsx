// depends 
import { useState } from "react"


export default function CustomizeNetwork () {

    const [showContainer, setShowContainer] = useState(false);

    return (
        <div id="CustomizeNetwork" className="px-8 py-32 gap-8 flex flex-col items-center">
            <div className="w-3/4 flex flex-col gap-y-4">
                <div className="font-bold text-3xl">There's No Place Like 127.0.0.1</div>
                <div className="italic">If your installation package includes home networking, fill out this form to help us pre-configure your network to uniquely support you.</div>
            </div>
            <form
                className="w-full lg:w-3/4 grid grid-cols-2 gap-8"
            >
                <div className="flex flex-col">
                    <label htmlhtmlFor="Name" className="font-bold">Name / Business Name</label>
                    <input 
                        name="name" 
                        type="text"
                        className="form-text" 
                    />
                </div>
                <div className="flex flex-col col-start-1">
                    <label htmlhtmlFor="phone" className="font-bold">Phone</label>
                    <input 
                        name="phone" 
                        type="phone"
                        className="form-text" 
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlhtmlFor="email" className="font-bold">Email</label>
                    <input 
                        name="email" 
                        type="email"
                        className="form-text" 
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlhtmlFor="network_name" className="font-bold">Network Name</label>
                    <input 
                        name="network_name" 
                        type="text"
                        className="form-text" 
                    />
                    <div className="mt-4 italic text-sm">Enter your desired network name and passcode that will be used to set up the network. Upon installation, the Name you select will be the name that appears on your devices when connecting to the in-home wifi.</div>
                </div>
                <div className="flex flex-col">
                    <label htmlhtmlhtmlFor="password" className="font-bold">Password</label>
                    <input 
                        name="password" 
                        type="text"
                        className="form-text" 
                    />
                    <div className="mt-4 italic text-sm">The password that you select will be used to secure your home's network. We recommend an 8-32 character password that is a mix of phrases, numbers, and symbols that are unique to your home and not easily guessed by outsiders.</div>
                </div>

                <div className="flex items-center space-x-3 mb-4">
                    <input
                        id="guest_network"
                        type="checkbox"
                        checked={showContainer}
                        onChange={(e) => setShowContainer(e.target.checked)}
                        aria-expanded={showContainer}
                        aria-controls="extra-info-container"
                        className="w-4 h-4 rounded"
                    />
                    <label htmlhtmlFor="guest_network" className="select-none font-bold">I Would Like a Guest Network</label>
                </div>

                {showContainer && (
                    <div
                        id="extra-info-container"
                        role="region"
                        aria-labelledby="guest-network"
                        className="grid grid-cols-2 gap-8 col-span-2"
                    >
                        <div className="flex flex-col">
                            <label htmlhtmlFor="guest_network_name" className="font-bold">Guest Network Name</label>
                            <input 
                                name="guest_network_name" 
                                type="text"
                                className="form-text" 
                            />
                        </div>
                        <div className="flex flex-col">
                            <label htmlhtmlhtmlFor="guest_password" className="font-bold">Guest Password</label>
                            <input 
                                name="guest_password" 
                                type="text"
                                className="form-text" 
                            />
                        </div>
                    </div>
                )}

                <button type="submit" className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-black hover:bg-black hover:text-white duration-300 border-2 border-transparent hover:border-white">Submit</button>
            </form>
        </div>
    )
}