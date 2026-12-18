// Wi-Fi limits: network names (SSIDs) max out at 32 characters, WPA2 passwords must be 8-63
const NETWORK_NAME_MAX = 32;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 63;

function validateNetworkName(value) {
    if (!value.trim()) return 'Network name is required.';
    if (value.length > NETWORK_NAME_MAX) return `Network name must be ${NETWORK_NAME_MAX} characters or fewer.`;
    return null;
}

function validatePassword(value) {
    if (!value) return 'Password is required.';
    if (value.length < PASSWORD_MIN) return `Password must be at least ${PASSWORD_MIN} characters.`;
    if (value.length > PASSWORD_MAX) return `Password must be ${PASSWORD_MAX} characters or fewer.`;
    return null;
}

export default function customerNetworkValidation(values) {

    const errors = {};

    if (!values.name.trim()) {
        errors.name = 'Name or business name is required.';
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

    const networkNameError = validateNetworkName(values.network_name);
    if (networkNameError) errors.network_name = networkNameError;

    const passwordError = validatePassword(values.password);
    if (passwordError) errors.password = passwordError;

    // Guest fields are only required when the guest network checkbox is checked
    if (values.guest_network) {
        const guestNameError = validateNetworkName(values.guest_network_name);
        if (guestNameError) {
            errors.guest_network_name = guestNameError;
        } else if (values.guest_network_name.trim() === values.network_name.trim()) {
            errors.guest_network_name = 'Guest network name must be different from your main network name.';
        }

        const guestPasswordError = validatePassword(values.guest_password);
        if (guestPasswordError) {
            errors.guest_password = guestPasswordError;
        } else if (values.guest_password === values.password) {
            errors.guest_password = 'Guest password must be different from your main password.';
        }
    }

    return errors;
}
