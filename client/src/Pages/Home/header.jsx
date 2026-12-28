import LazyImage from "../_layout/image/LazyImage";

export default function Header() {

    return(
        <header 
            id="Header" 
            className="p-16 flex flex-col md:flex-row gap-8 items-center justify-between bg-linear-to-b from-primary-blue-900 to-primary-blue-800"
        >

            {/* aspect matches hero.jpg (1242x699) */}
            <LazyImage
                src="/hero.jpg"
                alt="Audio Contractors project"
                className="rounded-3xl w-full md:w-2/3 shrink-0 aspect-[1242/699] shadow-black shadow-md"
                eager
            />

            <div className="">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-15 shadow-black text-shadow-sm">
                    Since 1997 
                    <br/> 
                    <span className="bg-linear-to-r from-white to-indigo-400 bg-clip-text text-transparent">Audio Contractors LLC </span> 
                    has embraced modern technology to expand the possibilities of home & corporate projects.
                </h1>
            </div>

        </header>
    )
}
