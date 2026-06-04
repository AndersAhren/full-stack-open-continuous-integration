import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import App from './App'
import './styles.css'

const publicPath = process.env.PUBLIC_PATH || '/'
const basename = publicPath === '/' ? undefined : publicPath.replace(/\/$/, '')

ReactDOM.createRoot(document.getElementById('app')).render(
  <Router basename={basename}>
    <App />
  </Router>
)
