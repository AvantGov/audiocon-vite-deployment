// Controlled select. `options` is an array of { value, label }; `placeholder` renders a disabled empty option.
export default function SelectInput({
    name, label, value, error, options, placeholder,
    onChange, onBlur, className = '',
}) {
    const errorId = `${name}-error`;
    return (
        <div className={`flex flex-col ${className}`.trim()}>
            <label htmlFor={name} className="font-bold">{label}</label>
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={error ? 'form-select form-error' : 'form-select'}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
            >
                {placeholder && <option value="" disabled>{placeholder}</option>}
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            {error && <span id={errorId} className="form-error-text">{error}</span>}
        </div>
    );
}
