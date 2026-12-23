export const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

export const EMAILJS_SALES_TEMPLATES = {
    client: {
        residential: 'template_ksd8zi8', // TODO: prob make different recipts for resi and comm so that  
        commercial: 'template_ksd8zi8',
    },
    internal: {
        residential: 'template_f9ntnax',
        commercial: 'template_knt0rmj',
    }
};

export const EMAILJS_SUPPORT_TEMPLATES = {
    client: {
        controlFour: 'template_jnluts1', // TODO: need to figure out how to sort through these in the handler 
        internet: 'template_cn5c9ii',
        sonos: 'template_xf4qhdr',
        sonyTv: 'template_vyj8eqy',
        default: 'template_71knjd4',
    },
    internal: {
        commercial: 'template_l4fe6y4', 
        residential: 'template_tib9vn3',
    }
};

export const EMAILJS_CUSTOM_NETWORK_TEMPLATES = {
    client: 'template_ksd8zi8',
    internal: 'template_t8584rj'
};