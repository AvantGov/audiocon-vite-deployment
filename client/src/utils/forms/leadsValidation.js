const project_types = [
    'new-construction',
    'retrofit',
    'remodel',
    'system-upgrade',
    'product-purchase',
    'other',
];

// Validation for the <Leads> form; mirrors contactSalesValidation.js but kept separate so the two can diverge
export default function leadsValidation(values) {

    const errors = {};

    if (!values.name.trim()) {
        errors.name = 'Full name is required.';
    
    } else if (values.name.trim().length < 2) {
    
        errors.name = 'Name must be at least 2 characters.';
    
    }

    // Business name is only required when the business checkbox is checked
    if (values.commercial_client && !values.business_name.trim()) {
        errors.business_name = 'Business name is required.';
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

    if (!values.location.trim()) {
        errors.location = 'Location is required.';
    }

    if (!values.project_type) {
        errors.project_type = 'Please select a project type.'
    } else if (!project_types.includes(values.project_type)) {
        errors.project_type = 'Please select a valid projects type.'
    }

    if (!values.description.trim()) {
        errors.description = 'Please add a short description of your project needs.'
    } else if (/^(.)\1{9,}$/.test(values.description)) {
        errors.description = 'Please enter a valid description.';
    }

    return errors;
}