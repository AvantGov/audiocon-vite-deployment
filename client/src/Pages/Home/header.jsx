export default function Header() {

    return(
        <header 
            id="Header" 
            className="p-16 flex flex-col md:flex-row gap-8 items-center justify-between bg-linear-to-b from-primary-blue-200 to-100% to-white/50"
        >

            <img
                src="/hero.jpg"
                className="rounded-3xl max-w-2/3 shadow-black shadow-md"
            />

            <div className="">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-15 shadow-black text-shadow-sm">
                    Since 1997 
                    <br/> 
                    <span className="bg-linear-to-r from-primary-blue-500 to-indigo-500 bg-clip-text text-transparent">Audio Contractors LLC </span> 
                    has embraced modern technology to expand the possibilities of home & corporate projects.
                </h1>
            </div>

        </header>
    )
}

// ? OG one
// <div className="text-center w-2/3">
//     <h1>Since 1997, <span className="text-primary-blue-500">Audio Contractors LLC</span> has embraced modern technology to expand the possibilities of home & corporate projects.</h1>
//     <p 
//         className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80"
//     >Our approach to Residential, Commercial, & Pro AV consultation is personalized from start to finish. Our sales experts handle the design, installation, and on-going service; while our technicians physically install and support your system. Our team works tirelessly to make sure customers know their system starting day one, and beyond. We are commited to empowering customers to own their system through collaborative design and on-site orientation, in order to create a life-changing experience.</p>
    
//     <p 
//         className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80"
//     >We work with a constantly-growing list of vendors to offer products for end-to-end solutions that meet goals & budget alike. Distributed home or office audio, lighting control, surveillance systems, infrastructure prewire, networking, home theaters ... the list is just getting started.</p>    
// </div>

// <div className="animate-float-pulse flex flex-col items-center w-full font-extralight text-[20px]">
//     <div className="">Explore More</div>
//     <div className="origin-center rotate-90">&#10095;</div>
// </div>


// ? another alt
// <div className="min-h-100 flex items-center justify-center bg-[url(/hero.jpg)] bg-cover bg-center p-16 rounded-3xl shadow-black/50 shadow-lg">
//     <h1 className="font-bold text-5xl w-1/2 text-center p-12">Since 1997, <span className="text-primary-blue-500">Audio Contractors LLC</span> has embraced modern technology to expand the possibilities of home & corporate projects.</h1>
// </div>