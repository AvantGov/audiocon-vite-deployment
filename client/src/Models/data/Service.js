export default class Service {

    constructor(data = {
        key: '',
        title: '',
        icon: '',
        content: '',
        path: '',
        params: [],
    }) {
        this.key = data.key;
        this.title = data.title;
        this.icon = data.icon;
        this.content = data.content;
        this.path = data.path;
        this.params = data.params;
    }
}