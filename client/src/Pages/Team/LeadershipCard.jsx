export default function LeadershipCard (props) {
    const item = props.props;

    return (
        <div className="group col-span-2 lg:col-span-1 h-full flex flex-col shadow-white/20 shadow-xl rounded-xl">
            
            <div className="w-full h-100 shrink-0 overflow-hidden rounded-t-xl">
                <img 
                    src={`img/${item.img}`}
                    alt={`${item.firstName} ${item.lastName}`}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            
            <div className="w-full flex-1 p-8 flex flex-col gap-y-2 bg-primary-blue-100 backdrop-blur-xl text-gray-800/80 transition-colors duration-500 rounded-b-xl">
                
                <div className="text-3xl font-bold">{item.firstName} {item.lastName}</div>
                
                <div className="font-bold italic">{item.title}</div>
                
                <div className="italic">Since {item.year}</div>

                <div className="mt-2 flex flex-col space-y-4">
                    {item.description.map((paragraph, index) => (
                        <div key={`leader_description_${index}`} className="font-light">
                            {paragraph}
                        </div>
                    ))}
                </div>
            </div>
        </div>

    );
};