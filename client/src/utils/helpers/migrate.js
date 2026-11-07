import { old_brands } from "../../assets/data/migrated/old_brands.js";
import { employee_about } from "../../assets/data/migrated/employee_about.js";


import Brand from "../../Models/data/Brand.js";
import Employee from "../../Models/data/Employee.js";

// for each of the old brands 
    // make a pre-formatted text block 
    // then add that block to preformatted big block 
    // then print that big ass block 

let output = [];

function migrate_brands() {
    old_brands.map((item, index) => {
        if (index > 100) { // ? just change this index to do 100 at a time since that's the console loimit
            output.push(new Brand({
            key: item.finalid,
            icon: '',
            name: item.lable,
            path: item.url,
            featured: false,
            icon: '',
            description: '',
            tags: [],
            params: [],
        }))
        }
    })

    console.log(output);
}

migrate_brands();

function migrate_employees() {
    employee_about.map((item, index) => {
        output.push(
            new Employee({
                key: item.key,
                firstName: item.firstName,
                lastName: item.lastName,
                title: item.title,
                img: item.img,
                year: item.year,
                department: item.dept,
                description: '',
                params: [],
            })
        )
    })

    // console.log(output);
}

// migrate_employees();