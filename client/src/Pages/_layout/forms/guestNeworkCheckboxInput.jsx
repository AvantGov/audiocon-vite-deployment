import CommercialCheckboxInput from './commercialCheckboxInput';

// "Guest network" checkbox: same markup as the business checkbox, with guest-network defaults
export default function GuestNetworkCheckboxInput({ checked, onChange }) {
    return (
        <CommercialCheckboxInput
            name="guest_network"
            label="I Would Like a Guest Network"
            controls="guest_network-container"
            checked={checked}
            onChange={onChange}
        />
    );
}
