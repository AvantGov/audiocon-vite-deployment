import { Link } from "react-router";

// classes 
import ConfirmationScreenData from "../../../Models/components/confirmationScreenData";

// Shown when a form doesn't pass a value for a field (e.g. <ConfirmationScreen /> with no data)
const DEFAULTS = Object.freeze({
    title: 'Thank You For Choosing Audio Contractors',
    subtext: 'We look forward to creating an ideal audio visual solution suited uniquely to your needs.',
});

// Usage: <ConfirmationScreen data={new ConfirmationScreenData({ title, subtext, next_path_copy, next_path })} />
export default function LeadConfirmationSection({ data = new ConfirmationScreenData() }) {

    const title = data.title || DEFAULTS.title;
    const subtext = data.subtext || DEFAULTS.subtext;

    return (
        <div
            id="ConfirmationScreen"
        >
            
            <div className="flex items-center w-full">
                
                <div className="p-12">

                    <div className="p-8 flex flex-col space-y-8 bg-primary-blue-900 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-75 border border-white/10 rounded-xl">
                        
                        <p className="text-5xl font-bold">{title}</p>
                        
                        <p className="italic text-xl">{subtext}</p>

                    </div>

                </div>
            
            </div>

        </div>
    );
}
