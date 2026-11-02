// classes
import Project from "../../Models/data/Project";

export const projects = [
    new Project({
        key: 'prj001', 
        title: 'Some Project',
        subtitle: 'This is a project we did',
        location: 'Madison, WI',
        date: new Date(2025, 1, 1),
        content: 'idk what to do here yet something needs to be done, need to find a way to do HTML maybe',
        hero: 'breeds/image/random', 
        slides: [
            'breeds/image/random',
            'breeds/image/random',
            'breeds/image/random',
        ], 
        tags: ['residential', 'commercial', 'home technology', 'home theater',], 
        params: [],
    }),
    new Project({
        key: 'prj002', 
        title: 'Some Project',
        subtitle: 'This is a project we did',
        location: 'Madison, WI',
        date: new Date(2024, 2, 4),
        content: 'idk what to do here yet something needs to be done, need to find a way to do HTML maybe',
        hero: 'breeds/image/random', 
        slides: [
            'breeds/image/random',
            'breeds/image/random',
            'breeds/image/random',
        ], 
        tags: ['residential', 'commercial', 'home technology', 'home theater',], 
        params: [],
    }),
    new Project({
        key: 'prj003', 
        title: 'Some Project',
        subtitle: 'This is a project we did',
        location: 'Madison, WI',
        date: new Date(2019, 4, 6),
        content: 'idk what to do here yet something needs to be done, need to find a way to do HTML maybe',
        hero: 'breeds/image/random', 
        slides: [
            'breeds/image/random',
            'breeds/image/random',
            'breeds/image/random',
        ], 
        tags: ['residential', 'commercial', 'home technology', 'home theater',], 
        params: [],
    }),
];


// ? template for creating new project
// new Project({
//     key: '', 
//     title: '',
//     subtitle: '',
//     location: '',
//     date: new Date.now(),
//     content: '',
//     hero: '', 
//     slides: [], 
//     tags: [], 
//     params: [],
// }),
