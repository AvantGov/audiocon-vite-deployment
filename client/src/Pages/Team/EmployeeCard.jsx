import LazyImage from "../_layout/image/LazyImage";

export default function EmployeeCard (props) {
    const item = props.props;


    return (
        // ? conditional logic is here to center erica since there is only one admin role right now 
        <div className={`flex flex-col items-center justify-around shadow-black/20 shadow-xl rounded-xl ${item.dept === 'Admin' ? 'col-start-2' : ''}`}>
            {/* TODO: find some way to pass information on how to place the image for each employee, might mean adding it to the image in the dadtaset and turning the image point into an object   */}
            <LazyImage
                src={`img/${item.img}`}
                alt={`${item.firstName} ${item.lastName}`}
                className="w-full min-w-100 h-100 rounded-t-xl"
                imgClassName="object-center transition-[opacity,transform]"
            />
            <div className="w-full p-8 flex flex-col gap-y-2 bg-indigo-800 backdrop-blur-xl duration-500 text-nowrap rounded-b-xl text-white">
                <div className="text-3xl font-bold">{item.firstName} {item.lastName}</div>
                <div className="font-bold italic">{item.title}</div>
                <div className="italic">Since {item.year}</div>
                <div className="font-light">{item.description}</div>
            </div>
        </div>
    )
}