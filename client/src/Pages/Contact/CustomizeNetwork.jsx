// depends
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { updateField, blurField, submitForm, sendCustomNetwork, resetForm } from "../../redux/forms/customNetworkFormSlice"


export default function CustomizeNetwork () {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.customNetwork
    );

    // Show a field's error once it has been touched (blur) or the form was submitted
    const hasError = (field) => Boolean(touched[field] && errors[field]);
    const fieldClass = (base, field) => (hasError(field) ? `${base} form-error` : base);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Checkboxes store a boolean; every other input stores its string value
        dispatch(updateField({ name, value: type === 'checkbox' ? checked : value }));
    };

    const handleBlur = (e) => {
        dispatch(blurField(e.target.name));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(submitForm());        // marks all fields touched and shows errors
        dispatch(sendCustomNetwork()); // only sends if the form is valid
    };

    useEffect(() => {
        dispatch(resetForm()) // start with a clean form each time the page mounts
    }, [dispatch])

    // Shared props for a field: wires value, handlers, error styling and aria attributes
    const fieldProps = (name, base) => ({
        id: name,
        name,
        value: values[name],
        onChange: handleChange,
        onBlur: handleBlur,
        className: fieldClass(base, name),
        'aria-invalid': hasError(name),
        'aria-describedby': hasError(name) ? `${name}-error` : undefined,
    });

    const errorText = (name) => hasError(name) && (
        <span id={`${name}-error`} className="form-error-text">{errors[name]}</span>
    );

    if (isSubmitted) {
        return (
            <div id="CustomizeNetwork" className="px-8 py-32 gap-8 flex flex-col items-center">
                <div className="w-full lg:w-3/4 p-6 border border-green-500 text-green-400">
                    <p className="font-bold text-lg">Network Details Submitted</p>
                    <p className="text-sm mt-1">Thank you, {values.name}. We will use these details to pre-configure your network.</p>
                </div>
            </div>
        );
    }

    return (
        <div id="CustomizeNetwork" className="px-8 py-32 gap-8 flex flex-col items-center">
            <div className="w-3/4 flex flex-col gap-y-4">
                <div className="font-bold text-3xl">There's No Place Like 127.0.0.1</div>
                <div className="italic">If your installation package includes home networking, fill out this form to help us pre-configure your network to uniquely support you.</div>
            </div>
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full lg:w-3/4 grid grid-cols-2 gap-8"
            >
                <input type="hidden" name="form_id" value={values.form_id} />

                <div className="flex flex-col">
                    <label htmlFor="name" className="font-bold">Name / Business Name</label>
                    <input type="text" {...fieldProps('name', 'form-text')} />
                    {errorText('name')}
                </div>
                <div className="flex flex-col col-start-1">
                    <label htmlFor="phone" className="font-bold">Phone</label>
                    <input type="tel" {...fieldProps('phone', 'form-text')} />
                    {errorText('phone')}
                </div>
                <div className="flex flex-col">
                    <label htmlFor="email" className="font-bold">Email</label>
                    <input type="email" {...fieldProps('email', 'form-text')} />
                    {errorText('email')}
                </div>

                <div className="flex flex-col">
                    <label htmlFor="network_name" className="font-bold">Network Name</label>
                    <input type="text" {...fieldProps('network_name', 'form-text')} />
                    {errorText('network_name')}
                    <div className="mt-4 italic text-sm">Enter your desired network name and passcode that will be used to set up the network. Upon installation, the Name you select will be the name that appears on your devices when connecting to the in-home wifi.</div>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="password" className="font-bold">Password</label>
                    <input type="text" {...fieldProps('password', 'form-text')} />
                    {errorText('password')}
                    <div className="mt-4 italic text-sm">The password that you select will be used to secure your home's network. We recommend an 8-32 character password that is a mix of phrases, numbers, and symbols that are unique to your home and not easily guessed by outsiders.</div>
                </div>

                <div className="flex items-center space-x-3 mb-4">
                    <input
                        id="guest_network"
                        name="guest_network"
                        type="checkbox"
                        checked={values.guest_network}
                        onChange={handleChange}
                        aria-expanded={values.guest_network}
                        aria-controls="guest_network-container"
                        className="w-4 h-4 rounded"
                    />
                    <label htmlFor="guest_network" className="select-none font-bold">I Would Like a Guest Network</label>
                </div>

                {values.guest_network && (
                    <div
                        id="guest_network-container"
                        role="region"
                        aria-labelledby="guest_network"
                        className="grid grid-cols-2 gap-8 col-span-2"
                    >
                        <div className="flex flex-col">
                            <label htmlFor="guest_network_name" className="font-bold">Guest Network Name</label>
                            <input type="text" {...fieldProps('guest_network_name', 'form-text')} />
                            {errorText('guest_network_name')}
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="guest_password" className="font-bold">Guest Password</label>
                            <input type="text" {...fieldProps('guest_password', 'form-text')} />
                            {errorText('guest_password')}
                        </div>
                    </div>
                )}

                {submitError && (
                    <span className="col-span-2 text-red-500 text-sm">{String(submitError)}</span>
                )}

                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-black hover:bg-black hover:text-white duration-300 border-2 border-transparent hover:border-white"
                >
                    {status === 'loading' ? 'Sending…' : 'Submit'}
                </button>
            </form>
        </div>
    )
}
