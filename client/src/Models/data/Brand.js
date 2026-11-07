export default class Brand {

    constructor(data = {
        key: '',
        icon: '',
        name: '',
        path: '',
        featured: false,
        icon: '',
        description: '',
        tags: [],
        params: [],
    }) {
        this.key = data.key;
        this.icon = data.icon;
        this.name = data.name;
        this.path = data.path;
        this.featured = data.featured;
        this.icon = data.icon;
        this.description = data.description;
        this.tags = data.tags;
        this.params = data.params;
    }
} 