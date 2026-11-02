export default class Project {

    constructor(data = {
        key: '', 
        title: '',
        subtitle: '',
        location: '',
        date: new Date,
        content: '',
        hero: '', 
        slides: [], 
        tags: [], 
        params: [],
    }) {
        this.key = data.key;
        this.title = data.title;
        this.subtitle = data.subtitle;
        this.location = data.location;
        this.date = data.date;
        this.content = data.content;
        this.hero = data.hero;
        this.slides = data.slides;
        this.tags = data.tags;
        this.params = data.params;
    }
}