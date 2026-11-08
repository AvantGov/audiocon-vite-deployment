export default class Service {

    constructor(data = {
        key: '',
        title: '',
        icon: '',
        image: '',
        content: {
            lead: '',
            bullets: [],
        },
        featured: false,
        category: '',
        path: '',
        projects: [],
        params: {},
    }) {
        this.key = data.key;
        this.title = data.title;
        this.icon = data.icon;
        this.image = data.image;
        this.content = data.content;
        this.featured = data.featured;
        this.category = data.category;
        this.path = data.path;
        this.projects = data.projects;
        this.params = data.params;
    }
}