export default function featuredBrand (props) {
    let data = props.props;

    return (
        <div className="p-12 flex items-center justify-between bg-linear-to-r from-primary-blue-500/50 from-60% to-indigo-500/50 backdrop-blur-3xl shadow-black/50 shadow-sm/50 text-white rounded-xl">
            <div className="flex flex-col gap-y-4 max-w-3/4">
                <div className="flex flex-col gap-y-2">
                    <h2 className="text-5xl font-bold">{data.name}</h2>
                    <p className="text-xl font-light italic truncate">{data.description.lead}</p>
                </div>
                <a 
                    href={data.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-primary-blue-300 duration-200 font-bold text-lg max-w-min text-nowrap"
                >Learn More &#x2192;</a>
            </div>
            <img
                src={data.icon}
                className="w-25"
            />
        </div>
    )
}