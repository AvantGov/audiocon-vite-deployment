import { useAppSelector, useAppDispatch } from '../../utils/hooks/reduxHooks';
import { updateField, blurField, submitForm } from '../../redux/forms/contactSalesFormSlice';

export default function ProjectForm() {
    const dispatch = useAppDispatch();
    const { values, errors, touched, isSubmitted } = useAppSelector(
        (state) => state.contactForm
    );

    const handleChange = (e) => {
    const { name, value } = e.target;
        dispatch(updateField({ name, value }));
    };

    const handleBlur = (e) => {
        dispatch(blurField(e.target.name));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(submitForm());
    };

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
        <div className="flex flex-col">
            <label htmlFor="name" className="font-bold">Name</label>
            <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="form-text"
            />
            {touched.name && errors.name && (
                <span className="text-red-500 text-sm mt-1">{errors.name}</span>
            )}
        </div>

        <div className="flex flex-col">
            <label htmlFor="business_name" className="font-bold">Business Name</label>
            <input
                id="business_name"
                name="business_name"
                type="text"
                value={values.business_name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="form-text"
            />
            {touched.business_name && errors.business_name && (
                <span className="text-red-500 text-sm mt-1">{errors.business_name}</span>
            )}
        </div>

        <div className="flex flex-col">
            <label htmlFor="phone" className="font-bold">Phone</label>
            <input
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className="form-text"
            />
            {touched.phone && errors.phone && (
                <span className="text-red-500 text-sm mt-1">{errors.phone}</span>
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
                className="form-text"
            />
            {touched.email && errors.email && (
                <span className="text-red-500 text-sm mt-1">{errors.email}</span>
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
                className="form-select appearance-none"
            >
                <option className="text-black" value="construction">New Construction</option>
                <option className="text-black" value="retrofit">Retrofitting</option>
                <option className="text-black" value="remodel">Remodeling</option>
                <option className="text-black" value="system">System Upgrade</option>
                <option className="text-black" value="product">Product Purchase</option>
                <option className="text-black" value="other">Other</option>
            </select>
            {touched.project_type && errors.project_type && (
                <span className="text-red-500 text-sm mt-1">{errors.project_type}</span>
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
                    className="form-textarea"
                />
                {touched.description && errors.description && (
                    <span className="text-red-500 text-sm mt-1">{errors.description}</span>
                )}
            </div>

            <button
                type="submit"
                className="btn col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-black hover:bg-black hover:text-white duration-300 border-2 border-transparent hover:border-white"
            >
            Submit
            </button>
        </form>
    </div>
  );
}
