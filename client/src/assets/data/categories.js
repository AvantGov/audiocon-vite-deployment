import Category from "../../Models/data/Category";

import { 
    CATEGORY_RESIDENTIAL,
    CATEGORY_COMMERCIAL,
    CATEGORY_HOME_TECHNOLOGY,
    CATEGORY_HOME_THEATER,
} from "../../constants/categories";

export const categories = [
    new Category({
        key: 'Cat_001',
        name: CATEGORY_RESIDENTIAL.display,
        path: CATEGORY_RESIDENTIAL.path,
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/fab528cc-6dd1-4420-b9ab-222746e55f00/public',
        icon: '/restart.svg',
        description: 'Intuitive, one-touch automation for everyone in the family.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_002',
        name: CATEGORY_COMMERCIAL.display,
        path: CATEGORY_COMMERCIAL.path,
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/62bb7fc6-8d41-4a3c-3bf2-3f7e1c5baf00/public',
        icon: '/restart.svg',
        description: 'Powerful integrations across systems that improve every meeting, event, and sermon.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_003',
        name: CATEGORY_HOME_TECHNOLOGY.display,
        path: CATEGORY_HOME_TECHNOLOGY.path,
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/0bdd7353-15a1-482b-4cc2-c4d1805fca00/public',
        icon: '/restart.svg',
        description: 'Perfect harmony between AV systems, intelligent lighting, and motorized window shading with a single command.',
        tags: [],
        params: {
            position: null,
        },
    }),
    new Category({
        key: 'Cat_004',
        name: CATEGORY_HOME_THEATER.display,
        path: CATEGORY_HOME_THEATER.path,
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/418683cd-f306-4234-6ea5-7256be4d5b00/public',
        icon: '/restart.svg',
        description: 'Stunning audio, crystal-clear visuals, and seamless control.',
        tags: [],
        params: {
            position: null,
        },
    }),

    
]; 