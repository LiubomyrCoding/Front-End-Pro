import { configureStore } from '@reduxjs/toolkit';
import { apiQuery } from "./StoreApi/storeApi.js";

export default configureStore({
    reducer: {
        [apiQuery.reducerPath]: apiQuery.reducer,
    },

    middleware: getDefaultMiddleware => {
        return getDefaultMiddleware().concat(apiQuery.middleware)
    }
})