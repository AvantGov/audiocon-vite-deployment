// const subjects = [
//     'audio',
//     'video',
//     'internet',
//     'device_failure',
//     'automation',
//     'new_device',
//     'other',
// ];

export default function contactSupportValidation(values) {

    const errors = {};

    if (!values.name.trim()) {
        errors.name = 'Full name is required.';
    
    } else if (values.name.trim().length < 2) {
        errors.name = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
        errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Please enter a valid email address.';
    }

    // Optional phone field: only validate format if user entered something
    if (values.phone.trim() && !/^\+?[\d\s().-]{7,20}$/.test(values.phone)) {
        errors.phone = 'Please enter a valid phone number.';
    }

    if (!values.message.trim()) {
        errors.message = 'Project details are required.';
    } else if (values.message.trim().length < 15) {
        errors.message = 'Please provide at least 15 characters.';
    }

    if (!values.project_type) {
        errors.project_type = 'Please select a project type.'
    } else if (!values.project_types.includes(values.project_type)) {
        errors.project_type = 'Please select a valid projects type.'
    }

    if (!values.description.trim()) {
        errors.description = 'Please add a short description of your project needs.'
    } else if (/^(.)\1{9,}$/.test(values.description)) {
        errors.description = 'Please enter a valid description.';
    }

    return errors;
}