// depends
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateField, blurField, submitForm, sendLeads, setPageUrl, resetForm } from '../../redux/forms/leadsFormSlice';

// styles
import { LEAD_DARK, LEAD_LIGHT, LEAD_IMAGE_DARK, LEAD_IMAGE_LIGHT, LEAD_DEFAULT } from "../../constants/_layout/leadStyles";

// comps
import TextInput from './forms/textInput';
import SelectInput from './forms/selectInput';
import TextareaInput from './forms/textareaInput';
import CommercialCheckboxInput from './forms/commercialCheckboxInput';
import LeadConfirmationSection from './application/leadConfirmationSection';

const projectTypes = [
    { value: 'new-construction', label: 'New Construction' },
    { value: 'retrofit', label: 'Retrofitting' },
    { value: 'remodel', label: 'Remodeling' },
    { value: 'system-upgrade', label: 'System Upgrade' },
    { value: 'product-purchase', label: 'Product Purchase' },
    { value: 'other', label: 'Other' },
];

const STYLES = {
    'light': LEAD_LIGHT,
    'dark': LEAD_DARK,
    'light-image': LEAD_IMAGE_LIGHT,
    'dark-image': LEAD_IMAGE_DARK,
};

// Usage: <Leads props={{ style: 'light-image', url: '/services/xyz' }} />
// `url` is the page the form is embedded on; falls back to the browser's current url if not passed.
export default function Leads(props) {
    const style = STYLES[props?.props?.style] ?? LEAD_DEFAULT;
    const url = props?.props?.url ?? window.location.href;

    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.leads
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
    // has been touched (blur) or the form was submitted.
    const field = (name) => ({
        name,
        value: values[name],
        error: touched[name] ? errors[name] : undefined,
        onChange: handleChange,
        onBlur: handleBlur,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(submitForm()); // marks all fields touched and shows errors
        dispatch(sendLeads());  // only sends if the form is valid
    };

    // Clean form on mount (the slice is shared by every page that renders <Leads>)
    useEffect(() => {
        dispatch(resetForm());
    }, [dispatch]);

    // Keep the hidden page_url in sync with the url prop
    useEffect(() => {
        dispatch(setPageUrl(url));
    }, [dispatch, url]);

    // The form sits mid-page, so bring the confirmation into view rather than jumping to the top
    useEffect(() => {
        if (isSubmitted) {
            document.getElementById('Leads')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [isSubmitted]);

    return (
        <div id="Leads" className={`relative w-full p-16 flex flex-col items-center ${style.background} ${style.text}`}>

            <div className="w-3/4 mt-8 mb-12">
                <div className="font-bold text-5xl text-center">Get In Touch</div>
            </div>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 gap-y-8"
                aria-hidden={isSubmitted}
            >
                {/* Disables every field and the button once submitted; `contents` keeps the fields in the form's grid */}
                <fieldset disabled={isSubmitted} className="contents">
                {/* Set by the slice from the checkbox below: 'commercial' or 'residential' */}
                <input type="hidden" name="lead_type" value={values.lead_type} />
                <input type="hidden" name="form_id" value={values.form_id} />
                <input type="hidden" name="page_url" value={values.page_url} />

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
                    className={`btn text-xl lg:col-span-2 w-full md:w-1/3 p-4 mt-4 ${style.button} ${style.buttonText}`}
                >
                    {status === 'loading' ? 'Sending…' : 'Submit'}
                </button>
                </fieldset>
            </form>

            {/* After a successful submit, the confirmation sits on top of the disabled form with a blurred backdrop */}
            {isSubmitted && (
                <div className="absolute inset-0 z-10 flex items-center justify-center p-8 backdrop-blur-md bg-black/30">
                    <div className="w-full max-w-5xl">
                        <LeadConfirmationSection />
                    </div>
                </div>
            )}
        </div>
    );
}
