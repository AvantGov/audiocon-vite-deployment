import { configureStore } from '@reduxjs/toolkit';
import contactSalesReducer from './forms/contactSalesFormSlice';
import contactSupportReducer from './forms/contactSupportFormSlice';
import customNetworkReducer from './forms/customNetworkFormSlice';
import leadsReducer from './forms/leadsFormSlice';

export const store = configureStore({
    reducer: {
        contactSales: contactSalesReducer,
        contactSupport: contactSupportReducer,
        customNetwork: customNetworkReducer,
        leads: leadsReducer,
    }
})

export const RootState = store.getState;
export const AppDispatch = store.dispatch;
export const AppStore = store;
