export default function changeTheater(url) {
    let frame = window.document.getElementById('theater_iframe');
    frame.setAttribute('src', url);
}