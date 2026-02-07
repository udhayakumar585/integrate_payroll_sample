import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import reportWebVitals from './reportWebVitals'
import { Sidebar } from 'lucide-react'
import Dashboard from './pages/Dashboard'

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <Dashboard/>
    <App />
  </React.StrictMode>
)

reportWebVitals()