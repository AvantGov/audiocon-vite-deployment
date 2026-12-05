export default function EmployeeCard (props) {
    const item = props.props;


    return (
        <div className="group col-span-2 flex flex-col items-center justify-around shadow-white/20 shadow-xl rounded-xl">
            <div className="w-full overflow-hidden rounded-t-xl">
                {/* TODO: find some way to pass information on how to place the image for each employee, might mean adding it to the image in the dadtaset and turning the image point into an object   */}
                <img 
                    src={`img/${item.img}`}
                    className="w-full min-w-100 max-h-100 object-cover object-center group-hover:scale-110 duration-500"
                />
            </div>
            <div className="w-full p-8 flex flex-col gap-y-2 bg-primary-blue-100/80 backdrop-blur-xl duration-500 text-nowrap rounded-b-xl text-gray-800/80">
                <div className="text-3xl font-bold">{item.firstName} {item.lastName}</div>
                <div className="font-bold italic">{item.title}</div>
                {/* TODO: could find a way to convert the year from the dataset and then just auto-calculate the tenure (maybe make the dataset be an actual year instead) */}
                <div className="italic">Since {item.year}</div>
                <div className="font-light">{item.description}</div>
            </div>
        </div>
    )
}