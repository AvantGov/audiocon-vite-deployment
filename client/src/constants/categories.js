// Category display names and url paths, derived from assets/data/categories.js.
// Use these instead of hardcoded strings so links and lookups stay consistent.

export const CATEGORY_RESIDENTIAL = Object.freeze({
    display: "Residential",
    path: "residential",
});

export const CATEGORY_COMMERCIAL = Object.freeze({
    display: "Commercial",
    path: "commercial",
});

export const CATEGORY_HOME_TECHNOLOGY = Object.freeze({
    display: "Home Technology",
    path: "home-technology",
});

export const CATEGORY_HOME_THEATER = Object.freeze({
    display: "Home Theater",
    path: "home-theater-services",
});

// All categories, in the same order as assets/data/categories.js
export const CATEGORIES = Object.freeze([
    CATEGORY_RESIDENTIAL,
    CATEGORY_COMMERCIAL,
    CATEGORY_HOME_TECHNOLOGY,
    CATEGORY_HOME_THEATER,
]);
