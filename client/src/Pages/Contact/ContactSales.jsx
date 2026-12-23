import { useDispatch, useSelector } from 'react-redux';
import { updateField, blurField, submitForm, sendContactSales, resetForm } from '../../redux/forms/contactSalesFormSlice';
import { useEffect } from 'react';

// comps
import TextInput from '../_layout/forms/textInput';
import SelectInput from '../_layout/forms/selectInput';
import TextareaInput from '../_layout/forms/textareaInput';
import CommercialCheckboxInput from '../_layout/forms/commercialCheckboxInput';
import ConfirmationScreen from '../_layout/application/confirmationScreen';
import ScrollToTop from '../_layout/scrollToTop';

// classes 
import ConfirmationScreenData from '../../Models/components/confirmationScreenData';

const projectTypes = [
    { value: 'new-construction', label: 'New Construction' },
    { value: 'retrofit', label: 'Retrofitting' },
    { value: 'remodel', label: 'Remodeling' },
    { value: 'system-upgrade', label: 'System Upgrade' },
    { value: 'product-purchase', label: 'Product Purchase' },
    { value: 'other', label: 'Other' },
];


export default function ProjectForm() {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.contactSales
    );

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Checkboxes store a boolean; every other input stores its string value
        dispatch(updateField({ name, value: type === 'checkbox' ? checked : value }));
    };

    const handleBlur = (e) => {
        dispatch(blurField(e.target.name));
    };

    // Common props for each field component. Error is only passed once the field
    // has been touched (blur) or the form was submitted, matching the previous behaviour.
    const field = (name) => ({
        name,
        value: values[name],
        error: touched[name] ? errors[name] : undefined,
        onChange: handleChange,
        onBlur: handleBlur,
    });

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
            <div>
                <ScrollToTop />
                <ConfirmationScreen data={ new ConfirmationScreenData({
                    title: 'Thank You For Choosing Audio Contractors',
                    subtext: 'We look forward to creating an ideal audio visual solution suited uniquely to your needs.',
                    next_path_copy: 'Return to Homepage',
                    next_path: '/',
                    params: {},
                })}/>            
            </div>
        );
    }

return (
    <div id='ContactSales' className='p-16 flex flex-col items-center bg-primary-blue-900'>
        
        <div className="w-3/4 mt-8 mb-12">
            <div className="font-bold text-5xl text-center">Contact Sales Team</div>
        </div>

        <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 gap-y-8"
        >
        {/* Set by the slice from the checkbox below: 'commercial' or 'residential' */}
        <input type="hidden" name="lead_type" value={values.lead_type} />
        <input type="hidden" name="form_id" value={values.form_id} />

        <TextInput {...field('name')} label="Name">
            <CommercialCheckboxInput
                checked={values.commercial_client}
                onChange={handleChange}
            />
        </TextInput>

        {values.commercial_client && (
            <TextInput
                {...field('business_name')}
                label="Business Name"
                containerProps={{
                    id: 'business_name-container',
                    role: 'region',
                    'aria-labelledby': 'commercial_client',
                }}
            />
        )}

        <TextInput {...field('phone')} label="Phone" type="tel" className="col-start-1" />

        <TextInput {...field('email')} label="Email" type="email" />

        <TextInput {...field('location')} label="Location (City, State)" />

        <SelectInput
            {...field('project_type')}
            label="Project Type"
            options={projectTypes}
            placeholder="Select a project type"
            className="gap-y-2 col-start-1"
        />

            <TextareaInput {...field('description')} label="Description" className="lg:col-span-2" />

            {submitError && (
                <span className="lg:col-span-2 text-red-500 text-sm">{String(submitError)}</span>
            )}

            <button
                type="submit"
                disabled={status === 'loading'}
                className="btn lg:col-span-2 w-full md:w-1/3 p-4 mt-4 bg-white text-primary-blue-800 hover:bg-transparent hover:text-white duration-300 border-2 border-transparent hover:border-white"
            >
            {status === 'loading' ? 'Sending…' : 'Submit'}
            </button>
        </form>
    </div>
  );
}
