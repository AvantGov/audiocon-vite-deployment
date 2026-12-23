import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import contactSupportValidation from '../../utils/forms/contactSupportValidation';
import handleContactSupportSubmission from '../../utils/forms/handlers/handleContactSupportSubmission';

export const sendContactSupport = createAsyncThunk(
    'contactSupport/send',
    async (_, { getState, rejectWithValue }) => {
        const { values } = getState().contactSupport;
        try {
            return await handleContactSupportSubmission({ formData: values });
        } catch (err) {
            return rejectWithValue(err.response?.data ?? err.message);
        }
    },
    {
        // Skip the request if the form is invalid or a request is already in flight
        condition: (_, { getState }) => {
            const { values, status } = getState().contactSupport;
            return status !== 'loading'
                && Object.keys(contactSupportValidation(values)).length === 0;
        },
    }
);


const initialState = {
    values: {
        name: '',
        commercial_client: false,
        lead_type: 'residential', // hidden field, kept in sync with commercial_client
        business_name: '',
        phone: '',
        email: '',
        location: '',
        issue_type: '',
        purchase: '',
        purchase_date: '',
        description: '',
        form_id: 'contactSupport', // hidden field, hardcoded form identifier
    },
    errors: {},
    touched: {},
    isSubmitted: false,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    submitError: null,
};

const contactSupportFormSlice = createSlice({
    name: 'contactSupport',
    initialState,

    reducers: {
        updateField: (state, action) => {
            const { name, value } = action.payload;
            state.values[name] = value;

            if (name === 'commercial_client') {
                // Hidden field: mirrors the business checkbox
                state.values.lead_type = value ? 'commercial' : 'residential';

                // Unchecking the business box hides the field, so drop its value and error state
                if (!value) {
                    state.values.business_name = '';
                    delete state.touched.business_name;
                }
            }
            state.errors = contactSupportValidation(state.values);
        },

        blurField: (state, action) => {
            const fieldName = action.payload;
            state.touched[fieldName] = true;
            state.errors = contactSupportValidation(state.values);
        },

        submitForm: (state) => {
            // Mark every field as touched on submit
            Object.keys(state.values).forEach((key) => {
                state.touched[key] = true;
            });

            // isSubmitted is set by sendContactSupport once the request succeeds
            state.errors = contactSupportValidation(state.values);
        },

        resetForm: () => initialState,
    },

    extraReducers: (builder) => {
        builder
            .addCase(sendContactSupport.pending, (state) => {
                state.status = 'loading';
                state.submitError = null;
            })
            .addCase(sendContactSupport.fulfilled, (state) => {
                state.status = 'succeeded';
                state.isSubmitted = true;
            })
            .addCase(sendContactSupport.rejected, (state, action) => {
                state.status = 'failed';
                state.submitError = action.payload ?? 'Something went wrong. Please try again.';
            });
    },
});

export const { updateField, blurField, submitForm, resetForm } = contactSupportFormSlice.actions;
export default contactSupportFormSlice.reducer;
