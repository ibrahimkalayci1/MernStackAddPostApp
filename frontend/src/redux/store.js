import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth.js';
import modalReducer from './reducers/modal.js';
import postReducer from './reducers/post.js';

const store = configureStore({
    reducer: {
        auth: authReducer,
        modal: modalReducer,
        posts : postReducer
    },
});

export default store;