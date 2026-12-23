// Controlled textarea.
export default function TextareaInput({
    name, label, value, error, onChange, onBlur, className = '', ...rest
}) {
    const errorId = `${name}-error`;
    return (
        <div className={`flex flex-col ${className}`.trim()}>
            <label htmlFor={name} className="font-bold">{label}</label>
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={error ? 'form-textarea form-error' : 'form-textarea'}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                {...rest}
            />
            {error && <span id={errorId} className="form-error-text">{error}</span>}
        </div>
    );
}
