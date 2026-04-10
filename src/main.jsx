
import { createRoot } from 'react-dom/client'
import './index.css'
import Approutes from './routes/Approutes.jsx'
import MainContext from './context/MainContext.jsx'
import { ToastContainer } from 'react-toastify'


createRoot(document.getElementById('root')).render(
  <MainContext>

    <Approutes></Approutes>
    <ToastContainer />

  </MainContext>
)
