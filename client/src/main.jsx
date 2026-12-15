// depends
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import ScrollToTop from "./Pages/_layout/scrollToTop";
import './index.css'
import App from './App.jsx'
import { store } from './redux/store.js';
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
       <Provider store={store}>

        <ScrollToTop />

        <App />

      </Provider>
      
    </BrowserRouter>,
)
