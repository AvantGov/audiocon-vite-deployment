import { createSlice } from '@reduxjs/toolkit';
import contactSalesValidation from '../../utils/forms/contactSalesValidation';


const initialState = {
    values: {
        name: '',
        business_name: '',
        phone: '',
        email: '',
        project_type: 'construction', // Matches your first <option>
        description: '',
    },
    errors: {},
    touched: {},
    isSubmitted: false,
};

const contactFormSlice = createSlice({
    name: 'contactForm',
    initialState,
    
    reducers: {
        updateField: (state, action) => {
            const { name, value } = action.payload;
            state.values[name] = value;
            state.errors = contactSalesValidation(state.values);
        },
        
        blurField: (state, action) => {
            const fieldName = action.payload;
            state.touched[fieldName] = true;
            state.errors = contactSalesValidation(state.values);
        },
        
        submitForm: (state) => {
                // Mark every field as touched on submit
                Object.keys(state.values).forEach((key) => {
                state.touched[key] = true;
            });

            const validationErrors = contactSalesValidation(state.values);
            state.errors = validationErrors;

            if (Object.keys(validationErrors).length === 0) {
                state.isSubmitted = true;
            }
        },
        
        resetForm: () => initialState,
    },
});

export const { updateField, blurField, submitForm, resetForm } = contactFormSlice.actions;
export default contactFormSlice.reducer;