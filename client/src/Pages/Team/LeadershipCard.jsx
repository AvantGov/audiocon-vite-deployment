import LazyImage from "../_layout/image/LazyImage";

export default function LeadershipCard (props) {
    const item = props.props;

    return (
        <div className="col-span-2 lg:col-span-1 h-full flex flex-col shadow-black/20 shadow-xl rounded-xl">
            
            <LazyImage
                src={`img/${item.img}`}
                alt={`${item.firstName} ${item.lastName}`}
                className="w-full h-100 shrink-0 rounded-t-xl"
                imgClassName="object-center transition-[opacity,transform] duration-300"
            />

            
            <div className="w-full flex-1 p-8 flex flex-col gap-y-2 bg-indigo-800 backdrop-blur-xl text-white transition-colors duration-500 rounded-b-xl">
                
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