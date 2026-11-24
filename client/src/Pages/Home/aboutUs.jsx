// depends 
import {Link} from 'react-router';

// css 


export default function AboutUs() {

    return(
        <div id='AboutUs' className=" text-white px-4 lg:px-8 py-24 bg-primary-blue-200">
            <div className="mx-auto max-w-full p-8 rounded-2xl lg:px-8 bg-primary-blue-800/20 backdrop-blur-3xl shadow-2xl shadow-black/10">
            <div className="mx-auto lg:mx-0">
                <h2 className="text-4xl font-extrabold tracking-tight text-pretty text-white sm:text-5xl">About Us</h2>
                <p className="mt-2 text-lg/6 italic">Our approach to Residential, Commercial, & Pro AV consultation is personalized from start to finish. Our sales experts handle the design, installation, and on-going service; while our technicians physically install and support your system. Our team works tirelessly to make sure customers know their system starting day one, and beyond. We are commited to empowering customers to own their system through collaborative design and on-site orientation, in order to create a life-changing experience.</p>
            </div>
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-24 gap-y-16 border-t border-white pt-10 sm:mt-16 sm:pt-5 lg:mx-0 lg:max-w-none lg:grid-cols-3">

                <article className="flex max-w-xl flex-col items-start justify-between">
                    <div className="flex items-center gap-x-4 text-xs">
                </div>
                    <div className="group relative grow">
                    <h3 className="mt-3 text-lg/6 font-semibold">
                        We've learned a lot over 20+ years
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm/6">Like all the greats, Audio Contractors was started in a garage in 1998 by sole owner and founder, John Deem.</p> 
                    <p className="mt-5 line-clamp-3 text-sm/6">Today, Audio Contractors has grown to be the longest-standing, singularly owned AV company in southern Wisconsin.</p>
                    <p className="mt-5 line-clamp-3 text-sm/6">We've spent these years forming lifelong customer relationships, one customer at a time.</p>
                    <p className="mt-5 line-clamp-3 text-sm/6">While the list constantly grows, we have never lost site of what matters most: carefully matching products and services that suit each client's unique needs.</p>
                    </div>
                    <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                    <div className="text-sm/6">
                        <p className="font-semibold">
                        <Link to="/services" className='text-primary-blue-600 transition duration-150 hover:underline'>
                            See Our Service Offerings &#x2192;
                        </Link>
                        </p>
                    </div>
                    </div>
                </article>

                <article className="flex max-w-xl flex-col items-start justify-between">
                    <div className="flex items-center gap-x-4 text-xs">
                </div>
                    <div className="group relative grow">
                    <h3 className="mt-3 text-lg/6 font-semibold  ">
                        Experienced professionals you can trust
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">Learning and building on two decades of technology trends, our team has a combined 100+ years of experience and countless certifications.</p> 
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">After completing installation, we provide vendor-class calibration for audio and video displays to put your products at peak performance.</p>
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">You can expect hand-on guidance from on-site technicians to learn how to operate your new system.</p>
                    </div>
                    <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                    <div className="text-sm/6">
                        <p className="font-semibold ">
                        <Link to="/team" className='text-primary-blue-600 transition duration-150 hover:underline'>
                            Get to Know Our Team &#x2192;
                        </Link>
                        </p>
                    </div>
                    </div>
                </article>

                <article className="flex max-w-xl flex-col items-start justify-between">
                    <div className="flex items-center gap-x-4 text-xs">
                </div>
                    <div className="group relative grow">
                    <h3 className="mt-3 text-lg/6 font-semibold  ">
                        Kind professionals at your service
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">Our goal is to match clients with AV systems and tools that prepare them for success; always at a fair price.</p> 
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">We understand that simplicity is best, and aim to deliver systems that meet each customer's unique needs.</p>
                    <p className="mt-5 line-clamp-3 text-sm/6 /80">$100 or $100,000, our objective is to exceed service expectations at every part of the project all the same.</p>
                    </div>
                    <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                    <div className="text-sm/6">
                        <p className="font-semibold ">
                        <Link to="/contact/sales" className='text-primary-blue-600 transition duration-150 hover:underline'>
                            Contact Our Sales Team &#x2192;
                        </Link>
                        </p>
                    </div>
                    </div>
                </article>

                </div>
            </div>
        </div>
    )
}