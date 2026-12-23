import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import clientNetworkValidation from '../../utils/forms/clientNetworkValidation';
import handleNetworkCustomizationSubmission from '../../utils/forms/handlers/handleNetworkCustomizationSubmission';

export const sendCustomNetwork = createAsyncThunk(
    'customNetwork/send',
    async (_, { getState, rejectWithValue }) => {
        const { values } = getState().customNetwork;
        try {
            return await handleNetworkCustomizationSubmission({ formData: values });
        } catch (err) {
            return rejectWithValue(err.response?.data ?? err.message);
        }
    },
    {
        // Skip the request if the form is invalid or a request is already in flight
        condition: (_, { getState }) => {
            const { values, status } = getState().customNetwork;
            return status !== 'loading'
                && Object.keys(clientNetworkValidation(values)).length === 0;
        },
    }
);


const initialState = {
    values: {
        name: '',
        phone: '',
        email: '',
        network_name: '',
        password: '',
        guest_network: false,
        guest_network_name: '',
        guest_password: '',
        form_id: 'customNetwork', // hidden field, hardcoded form identifier
    },
    errors: {},
    touched: {},
    isSubmitted: false,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    submitError: null,
};

const customNetworkFormSlice = createSlice({
    name: 'customNetwork',
    initialState,

    reducers: {
        updateField: (state, action) => {
            const { name, value } = action.payload;
            state.values[name] = value;

            // Unchecking the guest box hides its fields, so drop their values and error state
            if (name === 'guest_network' && !value) {
                state.values.guest_network_name = '';
                state.values.guest_password = '';
                delete state.touched.guest_network_name;
                delete state.touched.guest_password;
            }
            state.errors = clientNetworkValidation(state.values);
        },

        blurField: (state, action) => {
            const fieldName = action.payload;
            state.touched[fieldName] = true;
            state.errors = clientNetworkValidation(state.values);
        },

        submitForm: (state) => {
            // Mark every field as touched on submit
            Object.keys(state.values).forEach((key) => {
                state.touched[key] = true;
            });

            // isSubmitted is set by sendCustomNetwork once the request succeeds
            state.errors = clientNetworkValidation(state.values);
        },

        resetForm: () => initialState,
    },

    extraReducers: (builder) => {
        builder
            .addCase(sendCustomNetwork.pending, (state) => {
                state.status = 'loading';
                state.submitError = null;
            })
            .addCase(sendCustomNetwork.fulfilled, (state) => {
                state.status = 'succeeded';
                state.isSubmitted = true;
            })
            .addCase(sendCustomNetwork.rejected, (state, action) => {
                state.status = 'failed';
                state.submitError = action.payload ?? 'Something went wrong. Please try again.';
            });
    },
});

export const { updateField, blurField, submitForm, resetForm } = customNetworkFormSlice.actions;
export default customNetworkFormSlice.reducer;
