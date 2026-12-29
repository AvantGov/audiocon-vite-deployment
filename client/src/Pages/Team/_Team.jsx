// data 
import { employees } from "../../assets/data/employees";
import EmployeeCard from "./EmployeeCard";
import LeadershipCard from "./LeadershipCard";

export default function Team() {

    const management = employees.filter((item) => item.description !== '');
    const team = [
        {
            title: 'Sales',
            list: employees.filter((item) => item.dept === 'Sales'),
        },
        {
            title: 'System Support',
            list: employees.filter((item) => item.dept === 'System Support'),
        },
        {
            title: 'Client Support',
            list: employees.filter((item) => item.dept === 'Client Support'),
        },
        {
            title: 'Technicians',
            list: employees.filter((item) => item.dept === 'Technician'),
        }, 
        {
            title: 'Admin',
            list: employees.filter((item) => item.dept === 'Admin'),
        },
    ];

    return (
        <div id="Team" className="bg-primary-blue-900">
            <div className="p-8 flex flex-col gap-4 bg-black/50 shadow-black/10 shadow-lg">
                <h1 className="text-5xl font-bold text-shadow-black/50 text-shadow-xs">Our Team</h1>
                <div className="font-light text-xl text-shadow-black/40 text-shadow-xs">Behind every seamless system is our dedicated crew of project manager, programmers, and installers obsessed with getting the details right.</div>
            </div>
            <div className="pt-16 px-6">
                <h3 className="font-bold text-5xl pb-8 text-center">Leadership</h3>
                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {management.map((item) => {
                        return (
                            <LeadershipCard props={item} key={item.key}/>
                        );
                    })}
                </div>
            </div>
            <div className="p-12 lg:p-24">
                {team.map((item) => {
                    return (
                        <div key={item.title} className="my-12 lg:my-2 lg:p-16">
                            <h3 className="font-bold text-5xl pb-8 text-center">{item.title}</h3>
                            <div className={`w-full grid ${item.title === 'Sales' ? 'grid-cols-2' : 'grid-cols-3'} gap-8`}>
                                {item.list.map((item) => {
                                    return (
                                        <EmployeeCard props={item} key={item.key}/>
                                    );
                                })}
                            </div>
                        </div>
                        )
                    })}
                </div>
            </div>
    )
};