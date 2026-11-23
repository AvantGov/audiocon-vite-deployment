export default class Brand {

    constructor(data = {
        key: '',
        icon: '',
        name: '',
        path: '',
        featured: false,
        homepage: false,
        description: '',
        tags: [],
        params: {},
    }) {
        this.key = data.key;
        this.icon = data.icon;
        this.name = data.name;
        this.path = data.path;
        this.featured = data.featured;
        this.homepage = data.homepage;
        this.description = data.description;
        this.tags = data.tags;
        this.params = data.params;
    }
} 

// restaurants-and-sports-bars
// conference-rooms 
// houses-of-worship
// night-clubs-and-event-centers
// apartments-and-multiple-dwelling-units
// retail-stores
// commercial-grade-audio-and-acoustic-reinforcement 
// sound-masking-and-speech-privacy
// senior-living-centers
// commercial-acoustical-design

// whole-home-integrated-system
// automation-control 
// smart-lighting
// structure-wire-and-home-networking
// whole-house-music
// whole-home-communication
// media-rooms
// local-audio-video-systems
// home-theater
// room-acoustic-design 


