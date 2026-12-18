import { configureStore } from '@reduxjs/toolkit';
import contactSalesReducer from './forms/contactSalesFormSlice';
import contactSupportReducer from './forms/contactSupportFormSlice';
import customNetworkReducer from './forms/customNetworkFormSlice';

export const store = configureStore({
    reducer: {
        contactSales: contactSalesReducer,
        contactSupport: contactSupportReducer,
        customNetwork: customNetworkReducer,
    }
})

export const RootState = store.getState;
export const AppDispatch = store.dispatch;
export const AppStore = store;
