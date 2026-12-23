export default class ConfirmationScreenData {


    constructor(data = {
        title: '',
        subtext: '',
        next_path_copy: '',
        next_path: '',
        params: {},
    }) {
        this.title = data.title;
        this.subtext = data.subtext;
        this.next_path_copy = data.next_path_copy;
        this.next_path = data.next_path;
        this.params = data.params;
    }

    // TODO: future. accept name, business name, etc. to create a dynamic string 
    // TODO: and then use that in the subtext, create a new method here 
}