import 'bootstrap/dist/css/bootstrap.min.css';
import Dashboard from "./pages/Dashboard";
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/global.scss';
import {Route, Routes} from "react-router-dom";
import Layout from "./components/Layout"

function App() {
  return (
     
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Dashboard/>}></Route>
        </Route>
      </Routes>
        
  );
}

export default App;
