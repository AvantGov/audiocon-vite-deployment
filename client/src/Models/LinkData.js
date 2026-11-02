export default class LinkData {
    
    constructor(key, display, url, params = [], icon = null) {
        this.key = key;
        this.display = display;
        this.url = url;
        this.params = params;
        this.icon = icon;
    }
};