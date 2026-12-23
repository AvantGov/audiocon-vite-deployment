// depends 
import axios from 'axios';

// constants
import { EMAILJS_URL, EMAILJS_SALES_TEMPLATES } from '../../../constants/emailjs';

// utils 
import caseid from '../../caseId';

const templates = EMAILJS_SALES_TEMPLATES;


// Sends the <Leads> form using the same EmailJS templates as the contact sales form
export default async function handleLeadsSubmission(data) {

    const inputs = {...data.formData, uuid: caseid('lead')};
    console.log(inputs) 

    // send internal email 
    const internalResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: inputs.lead_type === 'residential' ? templates.internal.residential : templates.internal.commercial,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

    // send client email 
    const clientResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: inputs.lead_type === 'residential' ? templates.client.residential : templates.client.commercial,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

    console.log('internal response', internalResponse);
    console.log('client response', clientResponse);

    return ''
}