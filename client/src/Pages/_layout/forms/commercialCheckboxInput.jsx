// "On behalf of a business" checkbox. Expands/collapses the region named by `controls`.
export default function CommercialCheckboxInput({
    checked, onChange, controls = 'business_name-container',
    name = 'commercial_client', label = 'I Am Reaching Out on Behalf of a Business',
}) {
    return (
        <div className="flex gap-2 items-center my-2">
            <input
                id={name}
                name={name}
                type="checkbox"
                checked={checked}
                onChange={onChange}
                aria-expanded={checked}
                aria-controls={controls}
                className="w-4 h-4 rounded"
            />
            <label htmlFor={name} className="select-none font-bold">{label}</label>
        </div>
    );
}
