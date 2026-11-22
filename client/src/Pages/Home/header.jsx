// depends 

// assets 

// css 


export default function Header() {

    return(
        <header 
            id="Header" 
            className="h-200 bg-[url(/hero.jpg)] bg-black/85 bg-center bg-cover bg-blend-overlay flex flex-col justify-between items-start p-4 font-bold text-3xl lg:p-36"
        >
            <div>
                <h1>Since 1997, <span className="text-primary-blue-500">Audio Contractors LLC</span> has embraced modern technology to expand the possibilities of home & corporate projects.</h1>
                <p 
                    className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80"
                >Our approach to Residential, Commercial, & Pro AV consultation is personalized from start to finish. Our sales experts handle the design, installation, and on-going service; while our technicians physically install and support your system. Our team works tirelessly to make sure customers know their system starting day one, and beyond. We are commited to empowering customers to own their system through collaborative design and on-site orientation, in order to create a life-changing experience.</p>
                
                <p 
                    className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80"
                >We work with a constantly-growing list of vendors to offer products for end-to-end solutions that meet goals & budget alike. Distributed home or office audio, lighting control, surveillance systems, infrastructure prewire, networking, home theaters ... the list is just getting started.</p>    
            </div>

            <div className="animate-float-pulse flex flex-col items-center w-full font-extralight text-[20px]">
                <div className="">Explore More</div>
                <div className="origin-center rotate-90">&#10095;</div>
            </div>

        </header>
    )
}