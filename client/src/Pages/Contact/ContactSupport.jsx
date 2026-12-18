// depends
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { updateField, blurField, submitForm, sendContactSupport, resetForm } from "../../redux/forms/contactSupportFormSlice"


export default function ContactSupport() {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.contactSupport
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
        dispatch(submitForm());         // marks all fields touched and shows errors
        dispatch(sendContactSupport()); // only sends if the form is valid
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
            <div id="ContactSupport" className="px-8 py-32 gap-8 flex flex-col items-center">
                <div className="w-full lg:w-3/4 p-6 border border-green-500 text-green-400">
                    <p className="font-bold text-lg">Support Request Submitted</p>
                    <p className="text-sm mt-1">Thank you, {values.name}. We will be in touch soon.</p>
                </div>
            </div>
        );
    }

    return(
        <div id="ContactSupport" className="px-8 py-32 gap-8 flex flex-col items-center">
            <div className="w-3/4">
                <div className="font-bold text-3xl">Let Us Help</div>
                <div className="my-4 italic">This is something to say in the space where you say something that makes the customer want to reach out to the bsuiness to the message.</div>
            </div>
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full lg:w-3/4 grid grid-cols-2 gap-8"
            >
                {/* Set by the slice from the business checkbox: 'commercial' or 'residential' */}
                <input type="hidden" name="lead_type" value={values.lead_type} />
                <input type="hidden" name="form_id" value={values.form_id} />

                <div className="grid grid-cols-2 gap-4 col-span-4">
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="name" className="font-bold">Name</label>
                        <input type="text" {...fieldProps('name', 'form-text')} />
                        {errorText('name')}
                        <div className="my-4 flex gap-2 items-center">
                            <input
                                id="commercial_customer"
                                name="commercial_customer"
                                type="checkbox"
                                checked={values.commercial_customer}
                                onChange={handleChange}
                                aria-expanded={values.commercial_customer}
                                aria-controls="business_name-container"
                                className="w-4 h-4 rounded"
                            />
                            <label htmlFor="commercial_customer" className="select-none font-bold">I Am Reaching Out on Behalf of a Business</label>
                        </div>
                    </div>

                    {values.commercial_customer && (
                        <div
                            id="business_name-container"
                            role="region"
                            aria-labelledby="commercial_customer"
                            className="flex flex-col gap-y-2"
                        >
                            <label htmlFor="business_name" className="font-bold">Business Name</label>
                            <input type="text" {...fieldProps('business_name', 'form-text')} />
                            {errorText('business_name')}
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4 col-span-4">
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="phone" className="font-bold">Phone</label>
                        <input type="tel" {...fieldProps('phone', 'form-text')} />
                        {errorText('phone')}
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="email" className="font-bold">Email</label>
                        <input type="email" {...fieldProps('email', 'form-text')} />
                        {errorText('email')}
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="location" className="font-bold">Location <span className="font-light">- City, State</span></label>
                        <input type="text" {...fieldProps('location', 'form-text')} />
                        {errorText('location')}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 col-span-4">
                    {/* TODO: there might be something wrong with the border here it's not applying at the right thickness  */}
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="issue_type" className="font-bold">Issue Type</label>
                        <select {...fieldProps('issue_type', 'form-select appearance-none')}>
                            <option className="text-black" value="" disabled>Select an issue type</option>
                            <option className="text-black" value="audio">Audio Not Working</option>
                            <option className="text-black" value="video">Video Not Working</option>
                            <option className="text-black" value="internet">Internet Connection Not Working / Poor Performance</option>
                            <option className="text-black" value="device_failure">Device Failure / Not Powering On</option>
                            <option className="text-black" value="automation">Home or Office Automation Not Working</option>
                            <option className="text-black" value="new_device">Purchased New Device, New Help Integrating</option>
                            <option className="text-black" value="other">Other, Please Describe Issue Below</option>
                        </select>
                        {errorText('issue_type')}
                    </div>

                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="purchase" className="font-bold">Did You Purchase This Equipment From Audio Contractors?</label>
                        <select {...fieldProps('purchase', 'form-select appearance-none')}>
                            <option className="text-black" value="" disabled>Select yes or no</option>
                            <option className="text-black" value="yes">Yes</option>
                            <option className="text-black" value="no">No</option>
                        </select>
                        {errorText('purchase')}
                    </div>

                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="purchase_date" className="font-bold">Date Of Installation or Purchase <span className="font-light">- Month, Year</span></label>
                        <input type="month" {...fieldProps('purchase_date', 'form-text')} />
                        {errorText('purchase_date')}
                    </div>
                </div>

                <div className="flex flex-col col-span-4">
                    <label htmlFor="description" className="font-bold">Description</label>
                    <textarea {...fieldProps('description', 'form-textarea')} />
                    {errorText('description')}
                </div>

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
};
