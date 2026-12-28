// Service display names and url paths, derived from assets/data/services.js.
// `category` points at the matching category constant, so a service's full url is
// `/services/${SERVICE_X.category.path}/${SERVICE_X.path}`.

import {
    CATEGORY_RESIDENTIAL,
    CATEGORY_COMMERCIAL,
    CATEGORY_HOME_TECHNOLOGY,
    CATEGORY_HOME_THEATER,
} from './categories';

export const SERVICE_HOUSES_OF_WORSHIP = Object.freeze({
    display: "Houses of Worship",
    path: "houses-of-worship",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_RESTAURANTS_AND_SPORTS_BARS = Object.freeze({
    display: "Restaurants & Sports Bars",
    path: "restaurants-and-sports-bars",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_CONFERENCE_ROOMS = Object.freeze({
    display: "Conference Rooms",
    path: "conference-rooms",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_NIGHT_CLUBS_AND_EVENT_CENTERS = Object.freeze({
    display: "Night Clubs and Event Centers",
    path: "night-clubs-and-event-centers",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_APARTMENTS_AND_MULTIPLE_DWELLING_UNITS = Object.freeze({
    display: "Apartments and Multiple Dwelling Units",
    path: "apartments-and-multiple-dwelling-units",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_RETAIL_STORES = Object.freeze({
    display: "Retail Stores",
    path: "retail-stores",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_COMMERCIAL_GRADE_AUDIO_AND_ACOUSTIC_REINFORCEMENT = Object.freeze({
    display: "Commercial-Grade Audio and Acoustic Reinforcement",
    path: "commercial-grade-audio-and-acoustic-reinforcement",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_SOUND_MASKING_AND_SPEECH_PRIVACY = Object.freeze({
    display: "Sound Masking and Speech Privacy",
    path: "sound-masking-and-speech-privacy",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_SENIOR_LIVING_CENTERS = Object.freeze({
    display: "Senior Living Centers",
    path: "senior-living-centers",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_COMMERCIAL_ACOUSTICAL_DESIGN = Object.freeze({
    display: "Commercial Acoustical Design",
    path: "commercial-acoustical-design",
    category: CATEGORY_COMMERCIAL,
});

export const SERVICE_WHOLE_HOME_INTEGRATED_SYSTEMS = Object.freeze({
    display: "Whole Home Integrated Systems",
    path: "whole-home-integrated-systems",
    category: CATEGORY_HOME_TECHNOLOGY,
});

export const SERVICE_AUTOMATION_CONTROL = Object.freeze({
    display: "Automation Control",
    path: "automation-control",
    category: CATEGORY_HOME_TECHNOLOGY,
});

export const SERVICE_SMART_LIGHTING = Object.freeze({
    display: "Smart Lighting",
    path: "smart-lighting",
    category: CATEGORY_HOME_TECHNOLOGY,
});

export const SERVICE_STRUCTURE_WIRE_AND_HOME_NETWORKING = Object.freeze({
    display: "Structure Wire and Home Networking",
    path: "structure-wire-and-home-networking",
    category: CATEGORY_HOME_TECHNOLOGY,
});

export const SERVICE_WHOLE_HOME_COMMUNICATION = Object.freeze({
    display: "Whole Home Communication",
    path: "whole-home-communication",
    category: CATEGORY_HOME_TECHNOLOGY,
});

export const SERVICE_WHOLE_HOUSE_MUSIC = Object.freeze({
    display: "Whole House Music",
    path: "whole-home-music",
    category: CATEGORY_RESIDENTIAL,
});

export const SERVICE_MEDIA_ROOMS = Object.freeze({
    display: "Media Rooms",
    path: "media-rooms",
    category: CATEGORY_RESIDENTIAL,
});

export const SERVICE_LOCAL_AUDIO_AND_VIDEO_SYSTEMS = Object.freeze({
    display: "Local Audio & Video Systems",
    path: "local-audio-and-video-systems",
    category: CATEGORY_RESIDENTIAL,
});

export const SERVICE_HOME_THEATER_SERVICES = Object.freeze({
    display: "Home Theater Services",
    path: "home-theater-services",
    category: CATEGORY_HOME_THEATER,
});

export const SERVICE_ROOM_ACOUSTIC_DESIGN = Object.freeze({
    display: "Room Acoustic Design",
    path: "room-acoustic-design",
    category: CATEGORY_HOME_THEATER,
});

// All services, in the same order as assets/data/services.js
export const SERVICES = Object.freeze([
    SERVICE_HOUSES_OF_WORSHIP,
    SERVICE_RESTAURANTS_AND_SPORTS_BARS,
    SERVICE_CONFERENCE_ROOMS,
    SERVICE_NIGHT_CLUBS_AND_EVENT_CENTERS,
    SERVICE_APARTMENTS_AND_MULTIPLE_DWELLING_UNITS,
    SERVICE_RETAIL_STORES,
    SERVICE_COMMERCIAL_GRADE_AUDIO_AND_ACOUSTIC_REINFORCEMENT,
    SERVICE_SOUND_MASKING_AND_SPEECH_PRIVACY,
    SERVICE_SENIOR_LIVING_CENTERS,
    SERVICE_COMMERCIAL_ACOUSTICAL_DESIGN,
    SERVICE_WHOLE_HOME_INTEGRATED_SYSTEMS,
    SERVICE_AUTOMATION_CONTROL,
    SERVICE_SMART_LIGHTING,
    SERVICE_STRUCTURE_WIRE_AND_HOME_NETWORKING,
    SERVICE_WHOLE_HOME_COMMUNICATION,
    SERVICE_WHOLE_HOUSE_MUSIC,
    SERVICE_MEDIA_ROOMS,
    SERVICE_LOCAL_AUDIO_AND_VIDEO_SYSTEMS,
    SERVICE_HOME_THEATER_SERVICES,
    SERVICE_ROOM_ACOUSTIC_DESIGN,
]);
