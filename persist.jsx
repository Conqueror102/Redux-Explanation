// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import CounterSlice from './CounterSlice.jsx';

import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // uses localStorage

// config for the persist settings
const persistConfig = {
  key: 'root', // name of the storage key
  storage,     // use localStorage
};

// wrap our reducer with persist settings
const persistedReducer = persistReducer(persistConfig, CounterSlice);

// build our safe box (store)
export const store = configureStore({
  reducer: {
    value: persistedReducer,
  },
});

// set up persistor for the persist gate
export const persistor = persistStore(store);




// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
