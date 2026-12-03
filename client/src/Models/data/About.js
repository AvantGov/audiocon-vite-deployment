export default class About {

    constructor(data = {
        key: '',
        title: '',
        image: '',
        link: {
            text: '',
            path: '',
        },
        content: [],
        params: {},
    }) {
        this.key = data.key
        this.title = data.title
        this.image = data.image
        this.link = data.link
        this.content = data.content
        this.params = data.params
    }
}