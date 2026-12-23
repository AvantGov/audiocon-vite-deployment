// Controlled text-style input (text, email, tel, ...). Owns no state: the parent supplies value/handlers.
// `error` should only be passed once the field is touched, so errors don't show on first render.
// `children` render below the error inside the same container; `containerProps` go on the wrapper div.
export default function TextInput({
    name, label, value, error, type = 'text',
    onChange, onBlur, className = '', containerProps = {}, children, ...rest
}) {
    const errorId = `${name}-error`;
    return (
        <div className={`flex flex-col ${className}`.trim()} {...containerProps}>
            <label htmlFor={name} className="font-bold">{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={error ? 'form-text form-error' : 'form-text'}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                {...rest}
            />
            {error && <span id={errorId} className="form-error-text">{error}</span>}
            {children}
        </div>
    );
}
