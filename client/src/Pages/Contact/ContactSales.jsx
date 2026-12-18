import { useDispatch, useSelector } from 'react-redux';
import { updateField, blurField, submitForm, sendContactSales, resetForm } from '../../redux/forms/contactSalesFormSlice';
import { useEffect } from 'react';


export default function ProjectForm() {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.contactSales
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
        dispatch(submitForm());       // marks all fields touched and shows errors
        dispatch(sendContactSales()); // only sends if the form is valid
    };

    useEffect(() => {
        dispatch(resetForm()) // TODO: this also resets the inputs when refreshed .. so need to write them somewhere and then read them 
    }, [dispatch])

    if (isSubmitted) {
        return (
            <div className="w-full lg:w-3/4 p-6 border border-green-500 text-green-400">
                <p className="font-bold text-lg">Inquiry Submitted</p>
                <p className="text-sm mt-1">Thank you, {values.name}. We will be in touch soon.</p>
            </div>
        );
    }

return (
    <div id='ContactSales'>
        <div className="w-3/4">
            <div className="font-bold text-3xl">Get In Touch</div>
            <div className="italic">This is something to say in the space where you say something that makes the customer want to reach out to the bsuiness to the message.</div>
        </div>
        <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full lg:w-3/4 grid grid-cols-2 gap-4"
        >
        {/* Set by the slice from the checkbox below: 'commercial' or 'residential' */}
        <input type="hidden" name="lead_type" value={values.lead_type} />
        <input type="hidden" name="form_id" value={values.form_id} />

        <div className="col-span-2 flex gap-2 items-center">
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

        <div className="flex flex-col">
            <label htmlFor="name" className="font-bold">Name</label>
            <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClass("form-text", "name")}
                aria-invalid={hasError("name")}
                aria-describedby={hasError("name") ? "name-error" : undefined}
            />
            {hasError("name") && (
                <span id="name-error" className="form-error-text">{errors.name}</span>
            )}
        </div>

        {values.commercial_customer && (
            <div
                id="business_name-container"
                role="region"
                aria-labelledby="commercial_customer"
                className="flex flex-col"
            >
                <label htmlFor="business_name" className="font-bold">Business Name</label>
                <input
                    id="business_name"
                    name="business_name"
                    type="text"
                    value={values.business_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={fieldClass("form-text", "business_name")}
                    aria-invalid={hasError("business_name")}
                    aria-describedby={hasError("business_name") ? "business_name-error" : undefined}
                />
                {hasError("business_name") && (
                    <span id="business_name-error" className="form-error-text">{errors.business_name}</span>
                )}
            </div>
        )}

        <div className="flex flex-col">
            <label htmlFor="phone" className="font-bold">Phone</label>
            <input
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClass("form-text", "phone")}
                aria-invalid={hasError("phone")}
                aria-describedby={hasError("phone") ? "phone-error" : undefined}
            />
            {hasError("phone") && (
                <span id="phone-error" className="form-error-text">{errors.phone}</span>
            )}
        </div>

        <div className="flex flex-col">
            <label htmlFor="email" className="font-bold">Email</label>
            <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClass("form-text", "email")}
                aria-invalid={hasError("email")}
                aria-describedby={hasError("email") ? "email-error" : undefined}
            />
            {hasError("email") && (
                <span id="email-error" className="form-error-text">{errors.email}</span>
            )}
        </div>

        <div className="flex flex-col gap-y-2">
            <label htmlFor="project_type" className="font-bold">Project Type</label>
            <select
                id="project_type"
                name="project_type"
                value={values.project_type}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClass("form-select appearance-none", "project_type")}
                aria-invalid={hasError("project_type")}
                aria-describedby={hasError("project_type") ? "project_type-error" : undefined}
            >
                <option className="text-black" value="" disabled>Select a project type</option>
                <option className="text-black" value="construction">New Construction</option>
                <option className="text-black" value="retrofit">Retrofitting</option>
                <option className="text-black" value="remodel">Remodeling</option>
                <option className="text-black" value="system">System Upgrade</option>
                <option className="text-black" value="product">Product Purchase</option>
                <option className="text-black" value="other">Other</option>
            </select>
            {hasError("project_type") && (
                <span id="project_type-error" className="form-error-text">{errors.project_type}</span>
            )}
        </div>

            <div className="flex flex-col col-span-2">
                <label htmlFor="description" className="font-bold">Description</label>
                <textarea
                    id="description"
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={fieldClass("form-textarea", "description")}
                    aria-invalid={hasError("description")}
                    aria-describedby={hasError("description") ? "description-error" : undefined}
                />
                {hasError("description") && (
                    <span id="description-error" className="form-error-text">{errors.description}</span>
                )}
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
  );
}
