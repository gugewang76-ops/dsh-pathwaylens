import React from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app.jsx'
const store = {}
createRoot(document.getElementById('root')).render(
  <App store={store} load={async (id) => document.getElementById('pl-' + id).textContent} />,
)
