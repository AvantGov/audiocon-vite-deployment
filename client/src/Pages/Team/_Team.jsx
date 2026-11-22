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
            title: 'Customer Support',
            list: employees.filter((item) => item.dept === 'Customer Support'),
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
        <div id="Team">
            <div className="p-8 flex flex-col gap-4">
                <h1 className="text-5xl font-bold">Our Team</h1>
                <div className="font-light text-xl">Something that can be said about the team is the thing that the team says when they are a team and saying things for the teams sake to say things.</div>
            </div>
            <div className="p-8">
                <h3 className="font-bold text-5xl pb-8 text-center">Leadership</h3>
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-8">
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