import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import contactSalesValidation from '../../utils/forms/contactSalesValidation';
import handleSubmission from '../../utils/forms/handleSubmission';

export const sendContactSales = createAsyncThunk(
    'contactSales/send',
    async (_, { getState, rejectWithValue }) => {
        const { values } = getState().contactSales;
        try {
            return await handleSubmission({formData: values}); // ! where handleSUbmission is called 
        } catch (err) {
            return rejectWithValue(err.response?.data ?? err.message);
        }
    },
    {
        // Skip the request if the form is invalid or a request is already in flight
        condition: (_, { getState }) => {
            const { values, status } = getState().contactSales;
            return status !== 'loading'
                && Object.keys(contactSalesValidation(values)).length === 0;
        },
    }
);


const initialState = {
    values: {
        name: '',
        commercial_customer: false,
        lead_type: 'residential', // hidden field, kept in sync with commercial_customer
        business_name: '',
        phone: '',
        email: '',
        project_type: '',
        description: '',
        form_id: 'contactSales'
    },
    errors: {},
    touched: {},
    isSubmitted: false,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    submitError: null,
};

const contactSalesFormSlice = createSlice({
    name: 'contactSales',
    initialState,
    
    reducers: {
        updateField: (state, action) => {
            const { name, value } = action.payload;
            state.values[name] = value;

            if (name === 'commercial_customer') {
                // Hidden field: mirrors the business checkbox
                state.values.lead_type = value ? 'commercial' : 'residential';

                // Unchecking the business box hides the field, so drop its value and error state
                if (!value) {
                    state.values.business_name = '';
                    delete state.touched.business_name;
                }
            }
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

            // isSubmitted is set by sendContactSales once the request succeeds
            state.errors = contactSalesValidation(state.values);
        },
        
        resetForm: () => initialState,
    },

    extraReducers: (builder) => {
        builder
            .addCase(sendContactSales.pending, (state) => {
                state.status = 'loading';
                state.submitError = null;
            })
            .addCase(sendContactSales.fulfilled, (state) => {
                state.status = 'succeeded';
                state.isSubmitted = true;
            })
            .addCase(sendContactSales.rejected, (state, action) => {
                state.status = 'failed';
                state.submitError = action.payload ?? 'Something went wrong. Please try again.';
            });
    },
});

export const { updateField, blurField, submitForm, resetForm } = contactSalesFormSlice.actions;
export default contactSalesFormSlice.reducer;