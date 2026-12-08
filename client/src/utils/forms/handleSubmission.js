// utils 
import getNestedValue from "../getNestedValue";

const templates = {
    customer: {
        lead: '',
        support: {
            controlFour: 'template_jnluts1',
            internet: 'template_cn5c9ii',
            sonos: 'template_xf4qhdr',
            sonyTv: 'template_vyj8eqy',
            default: 'template_71knjd4',
        }
    },
    internal: {
        leads: {
            commercial: 'template_knt0rmj',
            residential: 'template_f9ntnax',
        },
        support: {
            customNetwork: 'template_t8584rj',
            support: 'template_tib9vn3',
        },
    },
}

export default function handleSubmission(data) {

    let template = getNestedValue(templates, data.emailTemplate);
    console.log(template);

    return ''
}