export default function LeadershipCard (props) {
    const item = props.props;

    return (
        <div className="group col-span-2 lg:col-span-1 flex flex-col items-center justify-around">
            <div className="w-full overflow-hidden">
                <img 
                    src={`img/${item.img}`}
                    className={`w-full h-100 object-cover object-center group-hover:scale-110 duration-500`}
                />
            </div>
            <div className="p-8 flex flex-col gap-y-2 bg-primary-blue-900 group-hover:bg-primary-blue-600 duration-500">
                <div className="text-3xl font-bold">{item.firstName} {item.lastName}</div>
                <div className="font-bold italic">{item.title}</div>
                {/* TODO: could find a way to convert the year from the dataset and then just auto-calculate the tenure (maybe make the dataset be an actual year instead) */}
                <div className="italic">Since {item.year}</div>
                <div className="font-light">{item.description}</div>
            </div>
        </div>
    );
};