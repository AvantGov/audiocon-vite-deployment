import LinkData from "./LinkData";

export default class SiteMapData extends LinkData {
    constructor(key, display, url, children = []) {
        super(key, display, url);
        this.children = children;
    }
}