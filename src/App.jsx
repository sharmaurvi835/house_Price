
import './App.css'
import Header from './assets/Header.jsx'
import Form from './assets/Form.jsx'
import { Routes, Route } from "react-router-dom";
import Details from "./assets/Details";
function App() {
  

  return (
    <> 
      <div className='container'>
        
        <Header>

        </Header>
        <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/details" element={<Details />} />
      </Routes>
        
        

      </div>
    </>
  );
}

export default App
