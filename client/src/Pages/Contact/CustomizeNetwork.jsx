// depends
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { updateField, blurField, submitForm, sendCustomNetwork, resetForm } from "../../redux/forms/customNetworkFormSlice"

// comps
import TextInput from '../_layout/forms/textInput';
import GuestNetworkCheckboxInput from '../_layout/forms/guestNeworkCheckboxInput';
import ConfirmationScreen from '../_layout/application/confirmationScreen';
import ScrollToTop from '../_layout/scrollToTop';

// classes 
import ConfirmationScreenData from "../../Models/components/confirmationScreenData";

export default function CustomizeNetwork () {
    const dispatch = useDispatch();
    const { values, errors, touched, isSubmitted, status, submitError } = useSelector(
        (state) => state.customNetwork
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
        dispatch(submitForm());        // marks all fields touched and shows errors
        dispatch(sendCustomNetwork()); // only sends if the form is valid
    };

    useEffect(() => {
        dispatch(resetForm()) // start with a clean form each time the page mounts
    }, [dispatch])

    if (isSubmitted) {
        return (
            <div>
                <ScrollToTop />
                <ConfirmationScreen data={ new ConfirmationScreenData({
                    title: 'Information Recieved',
                    subtext: 'This information helps our team pre-configure networks to desired settings before your installation date.',
                    next_path_copy: 'Return to Homepage',
                    next_path: '/',
                    params: {},
                })}/>            
            </div>
        );
    }

    return (
        <div id="CustomizeNetwork" className="p-16 flex flex-col items-center bg-primary-blue-900">

            <div className="w-3/4 mt-8 mb-12 flex flex-col gap-y-4">
                <div className="font-bold text-5xl text-center">There's No Place Like 127.0.0.1</div>
                <div className="italic text-center">If your installation package includes home networking, fill out this form to help us pre-configure your network to uniquely support you.</div>
            </div>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 gap-y-8"
            >
                <input type="hidden" name="form_id" value={values.form_id} />

                <TextInput {...field('name')} label="Name / Business Name" />

                <TextInput {...field('phone')} label="Phone" type="tel" className="col-start-1" />

                <TextInput {...field('email')} label="Email" type="email" />

                <TextInput {...field('network_name')} label="Network Name">
                    <div className="mt-4 italic text-sm">Enter your desired network name and passcode that will be used to set up the network. Upon installation, the Name you select will be the name that appears on your devices when connecting to the in-home wifi.</div>
                </TextInput>

                <TextInput {...field('password')} label="Password">
                    <div className="mt-4 italic text-sm">The password that you select will be used to secure your home's network. We recommend an 8-32 character password that is a mix of phrases, numbers, and symbols that are unique to your home and not easily guessed by outsiders.</div>
                </TextInput>

                <div className="col-start-1">
                    <GuestNetworkCheckboxInput
                        checked={values.guest_network}
                        onChange={handleChange}
                    />
                </div>

                {values.guest_network && (
                    <div
                        id="guest_network-container"
                        role="region"
                        aria-labelledby="guest_network"
                        className="grid grid-cols-1 lg:grid-cols-2 gap-6 gap-y-8 lg:col-span-2"
                    >
                        <TextInput {...field('guest_network_name')} label="Guest Network Name" />
                        <TextInput {...field('guest_password')} label="Guest Password" />
                    </div>
                )}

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
}
