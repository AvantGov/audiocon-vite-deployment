export default class About {

    constructor(data = {
        key: '',
        title: '',
        link: {
            text: '',
            path: '',
        },
        content: [],
        params: {},
    }) {
        this.key = data.key
        this.title = data.title
        this.link = data.link
        this.content = data.content
        this.params = data.params
    }
}