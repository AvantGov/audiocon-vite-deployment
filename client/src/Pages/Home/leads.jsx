export default function Leads (props) {

    // const background = props.props.background ?? 'bg-primary-blue-400'
    // TODO: make this handle the color better / find a better way to pass it in 
    

    return(
        <div id="Leads" className={`w-full px-8 py-32 gap-8 flex flex-col items-center ${background} text-black`}>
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
                {/* <div className="flex flex-col">
                    <label htmlFor="description" className="font-bold">Description</label>
                    <input 
                        name="description" 
                        type="textarea"
                        className="form-textarea" 
                    />
                </div> */}

                <button type="submit" className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-black text-primary-blue-300">Submit</button>
            </form>
            
            
            {/* 
                header container 
                    title 
                    subtext 
                form container 
                    name
                    business name 
                    email 
                    phone
                    service category 
                    description 
                    subit
            */}
        </div>
    )
}