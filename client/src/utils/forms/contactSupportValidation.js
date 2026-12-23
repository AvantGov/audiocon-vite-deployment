import {
    SUPPORT_TYPE_OTHER,
    SUPPORT_TYPE_AUDIO,
    SUPPORT_TYPE_AUTOMATION,
    SUPPORT_TYPE_DEVICE_FAILURE,
    SUPPORT_TYPE_INTERNET,
    SUPPORT_TYPE_VIDEO,
    SUPPORT_TYPE_NEW_DEVICE,
} from '../../constants/supportIssueTypes';

// Built from the shared constants so validation always matches the form's options
const issue_types = [
    SUPPORT_TYPE_AUDIO,
    SUPPORT_TYPE_VIDEO,
    SUPPORT_TYPE_INTERNET,
    SUPPORT_TYPE_DEVICE_FAILURE,
    SUPPORT_TYPE_AUTOMATION,
    SUPPORT_TYPE_NEW_DEVICE,
    SUPPORT_TYPE_OTHER,
].map((type) => type.value);

const purchase_options = ['yes', 'no'];

export default function contactSupportValidation(values) {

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
        errors.location = 'Please enter your city and state.';
    } else if (values.location.trim().length < 2) {
        errors.location = 'Please enter a valid city and state.';
    }

    if (!values.issue_type) {
        errors.issue_type = 'Please select an issue type.';
    } else if (!issue_types.includes(values.issue_type)) {
        errors.issue_type = 'Please select a valid issue type.';
    }

    if (!values.purchase) {
        errors.purchase = 'Please let us know where you purchased the equipment.';
    } else if (!purchase_options.includes(values.purchase)) {
        errors.purchase = 'Please select yes or no.';
    }

    // Optional month field (YYYY-MM): only validate if user entered something
    if (values.purchase_date) {
        const currentMonth = new Date().toISOString().slice(0, 7);
        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(values.purchase_date)) {
            errors.purchase_date = 'Please enter a valid month and year.';
        } else if (values.purchase_date > currentMonth) {
            errors.purchase_date = 'Date cannot be in the future.';
        }
    }

    if (!values.description.trim()) {
        errors.description = 'Please describe the issue you are having.';
    } else if (/^(.)\1{9,}$/.test(values.description)) {
        errors.description = 'Please enter a valid description.';
    }

    return errors;
}
