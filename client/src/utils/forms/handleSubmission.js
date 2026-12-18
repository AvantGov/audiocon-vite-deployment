// utils 
// import getNestedValue from "../getNestedValue";

import axios from 'axios';

const templates = {
    customer: {
        lead: {
            commercial: '',
            residential: '',
        },
        support: {
            controlFour: 'template_jnluts1',
            internet: 'template_cn5c9ii',
            sonos: 'template_xf4qhdr',
            sonyTv: 'template_vyj8eqy',
            default: 'template_71knjd4',
        }
    },
    internal: {
        lead: {
            commercial: 'template_knt0rmj',
            residential: 'template_f9ntnax',
        },
        support: {
            customNetwork: 'template_t8584rj',
            support: 'template_tib9vn3',
        },
    },
}

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

export default async function handleSubmission(data) {

    const inputs = data.formData;
    console.log(inputs);

    let internalTemplate = '';
    let customerTemplate = '';

    // TODO: need to make this handle all the form submissions since it's being called in all of them 
    // OR!!! i need to create different handlers and call them in the respective thunks .. which i may do tbh 

    switch (inputs.lead_type) {
        case 'residential':
            internalTemplate = templates.internal.lead.residential;
            customerTemplate = templates.customer.lead.residential;
        break;

        case 'commercial':
            internalTemplate = templates.internal.lead.commercial;
            customerTemplate = templates.customer.lead.commercial;
        break; 
        // TODO: fail gracefully here with default 
    };

    const response = await axios.post(EMAILJS_URL, {
        service_id: import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        template_id: 'template_kexegvs', //TODO: internalTemplate
        user_id: import.meta.env.VITE_EMAIL_JS_KEY,
        template_params: inputs,
    })

    console.log(response);


    return ''
}