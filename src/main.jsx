import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ContentProvider } from './ContentContext'
import './styles.css'
const root = document.getElementById('root')
const tree = (
  <React.StrictMode><BrowserRouter><ContentProvider initial={window.__RK__}><App /></ContentProvider></BrowserRouter></React.StrictMode>
)
// Prerendered pages carry data-ssr and are hydrated. Every other address (admin, new articles) is drawn in the browser.
if (root.hasAttribute('data-ssr')) hydrateRoot(root, tree)
else createRoot(root).render(tree)
