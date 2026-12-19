// utils
import caseid from '../../caseId';

// TODO: add EmailJS templates and API calls (see handleContactSalesSubmission.js)
export default async function handleContactSupportSubmission(data) {

    const inputs = { ...data.formData, uuid: caseid('support') };
    console.log(inputs);

    return '';
}
