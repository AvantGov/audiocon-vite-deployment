// utils
import caseid from '../../caseId';

// TODO: add EmailJS templates and API calls (see handleContactSalesSubmission.js)
export default async function handleNetworkCustomizationSubmission(data) {

    const inputs = { ...data.formData, uuid: caseid('network') };
    console.log(inputs);

    return '';
}
