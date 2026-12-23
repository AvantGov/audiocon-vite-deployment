import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import leadsValidation from '../../utils/forms/leadsValidation';
import handleLeadsSubmission from '../../utils/forms/handlers/handleLeadsSubmission';

export const sendLeads = createAsyncThunk(
    'leads/send',
    async (_, { getState, rejectWithValue }) => {
        const { values } = getState().leads;
        try {
            return await handleLeadsSubmission({ formData: values });
        } catch (err) {
            return rejectWithValue(err.response?.data ?? err.message);
        }
    },
    {
        // Skip the request if the form is invalid or a request is already in flight
        condition: (_, { getState }) => {
            const { values, status } = getState().leads;
            return status !== 'loading'
                && Object.keys(leadsValidation(values)).length === 0;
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
        project_type: '',
        description: '',
        form_id: 'leads',
        page_url: '', // hidden field, set from the url prop passed to <Leads>
    },
    errors: {},
    touched: {},
    isSubmitted: false,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    submitError: null,
};

const leadsFormSlice = createSlice({
    name: 'leads',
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
            state.errors = leadsValidation(state.values);
        },
        
        blurField: (state, action) => {
            const fieldName = action.payload;
            state.touched[fieldName] = true;
            state.errors = leadsValidation(state.values);
        },
        
        submitForm: (state) => {
                // Mark every field as touched on submit
                Object.keys(state.values).forEach((key) => {
                state.touched[key] = true;
            });

            // isSubmitted is set by sendLeads once the request succeeds
            state.errors = leadsValidation(state.values);
        },
        
        // Stores the url of the page the form is embedded on (not user-editable, so no validation)
        setPageUrl: (state, action) => {
            state.values.page_url = action.payload;
        },

        resetForm: () => initialState,
    },

    extraReducers: (builder) => {
        builder
            .addCase(sendLeads.pending, (state) => {
                state.status = 'loading';
                state.submitError = null;
            })
            .addCase(sendLeads.fulfilled, (state) => {
                state.status = 'succeeded';
                state.isSubmitted = true;
            })
            .addCase(sendLeads.rejected, (state, action) => {
                state.status = 'failed';
                state.submitError = action.payload ?? 'Something went wrong. Please try again.';
            });
    },
});

export const { updateField, blurField, submitForm, setPageUrl, resetForm } = leadsFormSlice.actions;
export default leadsFormSlice.reducer;