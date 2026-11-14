import Category from "../../Models/data/Category";

export const categories = [
    new Category({
        key: 'Cat_001',
        name: 'Residential',
        path: 'residential',
        image: '/hero.jpg',
        icon: '/restart.svg',
        description: 'This is some content to fill the content about this category.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_002',
        name: 'Commercial',
        path: 'commercial',
        image: '/hero.jpg',
        icon: '/restart.svg',
        description: 'This is some content to fill the content about this category.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_003',
        name: 'Home Technology',
        path: 'home-technology',
        image: 'hero.jpg',
        icon: '/restart.svg',
        description: 'This is some content to fill the content about this category.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_004',
        name: 'Home Theater',
        path: 'home-theater-services',
        image: 'hero.jpg',
        icon: '/restart.svg',
        description: 'This is some content to fill the content about this category.',
        tags: [],
        params: {
            position: null,
        },
    }),

    
]; 