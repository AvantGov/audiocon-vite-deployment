// depends 
import axios from 'axios';

// constants
import { EMAILJS_URL, EMAILJS_SUPPORT_TEMPLATES } from '../../../constants/emailjs';
import { 
    SUPPORT_TYPE_AUDIO, 
    SUPPORT_TYPE_AUTOMATION,  
    SUPPORT_TYPE_INTERNET, 
    SUPPORT_TYPE_VIDEO,
} from "../../../constants/supportIssueTypes";


// utils
import caseid from '../../caseId';

const templates = EMAILJS_SUPPORT_TEMPLATES;

// Maps each issue type to its client email template; anything unmapped falls back to the default
const CLIENT_TEMPLATE_BY_ISSUE = Object.freeze({
    [SUPPORT_TYPE_INTERNET.value]:   templates.client.internet,
    [SUPPORT_TYPE_AUTOMATION.value]: templates.client.controlFour,
    [SUPPORT_TYPE_AUDIO.value]:      templates.client.sonos,
    [SUPPORT_TYPE_VIDEO.value]:      templates.client.sonyTv,
    // SUPPORT_TYPE_DEVICE_FAILURE, SUPPORT_TYPE_NEW_DEVICE and SUPPORT_TYPE_OTHER use the default
});

// TODO: add EmailJS templates and API calls (see handleContactSalesSubmission.js)
export default async function handleContactSupportSubmission(data) {

    const inputs = { ...data.formData, uuid: caseid('support') };
    console.log(inputs);

    const clientTemplate = CLIENT_TEMPLATE_BY_ISSUE[inputs.issue_type] ?? templates.client.default;

    // send internal email 
    const internalResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: inputs.commercial_client ? templates.internal.commercial : templates.internal.residential,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

    // send client email 
    const clientResponse = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: clientTemplate,
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })    

    console.log('internal response', internalResponse);
    console.log('client response', clientResponse);

    return '';
}
