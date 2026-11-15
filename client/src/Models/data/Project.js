export default class Project {

    constructor(data = {
        key: '', 
        title: '',
        subtitle: '',
        location: '',
        hero: '', 
        date: new Date(2026, 11, 1),
        featured: false,
        homepage: false,
        summary: '',
        content: [], 
        slides: [], 
        tags: [], 
        brands: [],
        params: {},
    }) {
        
        this.key = data.key;
        this.title = data.title;
        this.subtitle = data.subtitle;
        this.location = data.location;
        this.hero = data.hero;
        this.date = data.date;
        this.featured = data.featured;
        this.homepage = data.homepage;
        this.summary = data.summary;
        this.content = data.content;
        this.slides = data.slides;
        this.tags = data.tags;
        this.brands = data.brands;
        this.params = data.params;
    }
}