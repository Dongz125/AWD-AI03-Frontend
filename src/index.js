import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-toastify/dist/ReactToastify.css'
import './styles/global.css'
import { ToastContainer } from 'react-toastify'

import App from './App'
import React from 'react'
import ReactDOM from 'react-dom/client'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
        <ToastContainer position="top-right" autoClose={2500} />
    </React.StrictMode>,
)
