import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from './Pages/Home.jsx';
import { Login } from './Pages/Login.jsx';
import { NotFound } from './Pages/NotFound.jsx';

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
