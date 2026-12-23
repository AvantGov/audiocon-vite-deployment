// depends
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { updateField, blurField, submitForm, sendContactSupport, resetForm } from "../../redux/forms/contactSupportFormSlice"

// constants
import { 
    SUPPORT_TYPE_OTHER, 
    SUPPORT_TYPE_AUDIO, 
    SUPPORT_TYPE_AUTOMATION, 
    SUPPORT_TYPE_DEVICE_FAILURE, 
    SUPPORT_TYPE_INTERNET, 
    SUPPORT_TYPE_VIDEO,
    SUPPORT_TYPE_NEW_DEVICE,
} from "../../constants/supportIssueTypes";

// comps
import TextInput from '../_layout/forms/textInput';
import SelectInput from '../_layout/forms/selectInput';
import TextareaInput from '../_layout/forms/textareaInput';
import CommercialCheckboxInput from '../_layout/forms/commercialCheckboxInput';
import ConfirmationScreen from '../_layout/application/confirmationScreen';
import ScrollToTop from '../_layout/scrollToTop';

// classes 
import ConfirmationScreenData from "../../Models/components/confirmationScreenData";

const issueTypes = [
    SUPPORT_TYPE_OTHER, 
    SUPPORT_TYPE_AUDIO, 
    SUPPORT_TYPE_AUTOMATION, 
    SUPPORT_TYPE_DEVICE_FAILURE, 
    SUPPORT_TYPE_INTERNET, 
    SUPPORT_TYPE_VIDEO,
    SUPPORT_TYPE_NEW_DEVICE,
];

const purchaseOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
];


export default function ContactSupport() {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.contactSupport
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
        dispatch(submitForm());         // marks all fields touched and shows errors
        dispatch(sendContactSupport()); // only sends if the form is valid
    };

    useEffect(() => {
        dispatch(resetForm()) // start with a clean form each time the page mounts
    }, [dispatch])

    if (isSubmitted) {
        return (
            <>
                <ScrollToTop />
                <ConfirmationScreen data={ new ConfirmationScreenData({
                    title: 'We Will Be In Touch Soon',
                    subtext: 'Our support team will review your response and respond soon.',
                    next_path_copy: 'Return to Homepage',
                    next_path: '/',
                    params: {},
                })}/>
            </>
        );
    }

    return (
        <div id="ContactSupport" className="p-16 flex flex-col items-center bg-primary-blue-900">

            <div className="w-3/4 mt-8 mb-12">
                <div className="font-bold text-5xl text-center">Let Us Help</div>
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
                    {...field('issue_type')}
                    label="Issue Type"
                    options={issueTypes}
                    placeholder="Select an issue type"
                    className="gap-y-2 col-start-1"
                />

                <SelectInput
                    {...field('purchase')}
                    label="Did You Purchase This Equipment From Audio Contractors?"
                    options={purchaseOptions}
                    placeholder="Select yes or no"
                    className="gap-y-2"
                />

                <TextInput {...field('purchase_date')} label="Date Of Installation or Purchase (Month, Year)" type="month" />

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
    )
};
