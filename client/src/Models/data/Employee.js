export default class Employee {

    constructor(data = {
        key: '',
        firstName: '',
        lastName: '',
        title: '',
        img: '',
        year: new Date(),
        dept: '',
        description: '',
        params: {},
    }) {
        this.key = data.key;
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.title = data.title;
        this.img = data.img;
        this.year = data.year;
        this.dept = data.dept;
        this.description = data.description;
        this.params = data.params;
    }
};
