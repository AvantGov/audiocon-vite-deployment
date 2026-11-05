// depends 
import {Link} from 'react-router';

// classes
import Service from '../../Models/data/Service';

// TODO: this is just temporary data to get the interface up and running, will eventually import the dataset once it's in place 
const services = [
    new Service({
        key: 'service_1',
        title: 'Residential',
        icon: '/restart.svg',
        content: 'This is some content that will go in here to fill the requirement of there being some content in the service where it is contentful.',
        path: 'services/residential',
        params: [],
    }),
    new Service({
        key: 'service_2',
        title: 'Commercial',
        icon: '/restart.svg',
        content: 'This is some content that will go in here to fill the requirement of there being some content in the service where it is contentful.',
        path: 'services/commercial',
        params: [],
    }),
    new Service({
        key: 'service_3',
        title: 'Home Security',
        icon: '/restart.svg',
        content: 'This is some content that will go in here to fill the requirement of there being some content in the service where it is contentful.',
        path: 'services/home-security',
        params: [],
    }),
    new Service({
        key: 'service_4',
        title: 'Something Else',
        icon: '/restart.svg',
        content: 'This is some content that will go in here to fill the requirement of there being some content in the service where it is contentful.',
        path: 'services/something-else',
        params: [],
    }),
];

export default function ServicesList() {

    return(
        <div id="ServicesList" className='w-full h-full flex flex-col shadow-2xl shadow-black '>
            
            <div className='w-full py-8 flex flex-col items-center justify-center'>
            
                <h3 className='text-6xl font-bold text-blue-300 text-center'>Our Services</h3>
                        
            </div>
            
            <div className='w-full h-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12'>

                {services.map((item, index) => {

                    // todo: make a "make background" util function that i can just pull around to all the places that i am doing it


                    return (
                        <Link 
                            to={item.path}
                            key={item.key}
                            className='group'
                        >
                            <div className='min-h-max bg-[url("/hero.jpg")] bg-black/50 bg-center bg-cover group-hover:rotate-y-180 duration-1000 rounded-2xl transform-3d'>
                                <div className='w-full h-full bg-black/50 group-hover:bg-black/90 flex flex-col gap-12 px-24 pt-28 pb-24 items-center justify-center duration-1000'>
                                    <img 
                                        src={item.icon}
                                        className='w-8 h-8 group-hover:rotate-y-180 duration-1000'
                                    />
                                    <div className='text-4xl font-bold group-hover:rotate-y-180 duration-1000'>{item.title}</div>
                                    <div className='opacity-0 group-hover:opacity-100 group-hover:rotate-y-180 duration-1000 text-center'>{item.content}</div>
                                </div>
                            </div>
                        </Link>
                    );
                })}

            </div>
        </div>
    )
}