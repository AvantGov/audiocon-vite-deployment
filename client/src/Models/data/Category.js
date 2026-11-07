export default class Category {

    constructor(data = {
        key: '',
        name: '',
        image: '',
        icon: '',
        description: '',
        tags: [],
        params: {},
    }) {
        this.key = data.key;
        this.name = data.name;
        this.image = data.image;
        this.description = data.description;
        this.icon = data.icon;
        this.tags = data.tags;
        this.params = data.params;
    }
};