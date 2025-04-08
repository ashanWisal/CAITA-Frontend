import { BrowserRouter as Router } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css'
import { AppRoutes } from './routes/AppRoutes'

function App() {
 
  return (
    <>
    <ToastContainer />
     <Router>
        <AppRoutes />
      </Router>
    </>
  )
}

export default App