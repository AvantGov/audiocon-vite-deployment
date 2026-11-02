export default class Brand {

    constructor(data = {
        key: '',
        icon: '',
        name: '',
        path: '',
        description: '',
        params: [],
    }) {
        this.key = data.key;
        this.icon = data.icon;
        this.name = data.name;
        this.path = data.path;
        this.description = data.description;
        this.params = data.params;
    }
} 