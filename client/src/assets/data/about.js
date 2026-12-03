import About from "../../Models/data/About";

export const about = [
    new About({
        key: 'about_001',
        title: "We\'ve learned a lot over 20+ years",
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/cb775809-d19a-431a-1d40-e993acdf9500/public',
        link: {
            text: "See Our Service Options",
            path: 'services',
        },
        content: [
            "Like all the greats, Audio Contractors was started in a garage in 1998 by sole owner and founder, John Deem.",
            "Today, Audio Contractors has grown to be the longest-standing, singularly owned AV company in southern Wisconsin.",
            "We've spent these years forming lifelong customer relationships, one customer at a time.",
            "While the list constantly grows, we have never lost site of what matters most: carefully matching products and services that suit each client's unique needs.",   
        ],
        params: {},
    }),
    new About({
        key: 'about_002',
        title: 'Experienced professionals you can trust',
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/df94a931-5dc1-4114-3587-7ea933f22c00/public',
        link: {
            text: "Get to Know Our Team",
            path: 'team',
        },
        content: [
            "Learning and building on two decades of technology trends, our team has a combined 100+ years of experience and countless certifications.", 
            "After completing installation, we provide vendor-class calibration for audio and video displays to put your products at peak performance.",
            "You can expect hand-on guidance from on-site technicians to learn how to operate your new system.",               
        ],
        params: {},
    }),
    new About({
        key: 'about_003',
        title: 'Kind professionals at your service',
        image: 'https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/ebbaff40-8772-445f-bb32-b578043a2c00/public',
        link: {
            text: "Contact Our Sales Team",
            path: 'contact/sales',
        },
        content: [
            "Our goal is to match clients with AV systems and tools that prepare them for success; always at a fair price.", 
            "We understand that simplicity is best, and aim to deliver systems that meet each customer's unique needs.",
            "$100 or $100,000, our objective is to exceed service expectations at every part of the project all the same.",           
        ],
        params: {},
    }),
];