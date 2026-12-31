import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { cleanAddress } from './analytics'
import './index.css'

cleanAddress()
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
