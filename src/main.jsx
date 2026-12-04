import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthContextProvider } from './Context/AuthContext.jsx'
import { ContactContextProvider } from './Context/ContactContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <ContactContextProvider>
        <App />
      </ContactContextProvider>
    </AuthContextProvider>
  </BrowserRouter>
)