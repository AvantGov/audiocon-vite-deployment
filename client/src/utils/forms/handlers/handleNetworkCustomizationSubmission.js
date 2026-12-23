// utils
import axios from 'axios';
import caseid from '../../caseId';

// constants
import { EMAILJS_URL, EMAILJS_CUSTOM_NETWORK_TEMPLATES } from '../../../constants/emailjs';

const templates = EMAILJS_CUSTOM_NETWORK_TEMPLATES;

export default async function handleNetworkCustomizationSubmission(data) {

    const inputs = { ...data.formData, uuid: caseid('network') };
    console.log(inputs);

    // send internal email 
    const internalResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: templates.internal,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

        // send internal email 
    const clientResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: templates.client,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

    console.log('internal', internalResponse);
    console.log('client:', clientResponse)

    return '';
}
