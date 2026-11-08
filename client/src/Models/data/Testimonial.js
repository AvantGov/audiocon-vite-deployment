export default class Testimonial {

    constructor(data = {
        key: '',
        image: '',
        title: '',
        content: '',
        attribution: '',
        params: {},
    }) {
        this.key = data.key;
        this.image = data.image;
        this.title = data.title;
        this.content = data.content;
        this.attribution = data.attribution;
        this.params = data.params;
    }
};