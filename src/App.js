import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/global.scss';
import {Route, Routes} from "react-router-dom";
import MobileBar from './components/MobileBar';

function App() {
  return (
      <div>
        

        {/*Sidebar auf großen Bildschirmen sichtbar*/}
        <div>
          <Routes>
            <Route path="/" element={<Dashboard/>}></Route>
          </Routes>
        </div>
        {/*Sidebar auf kleine Bildschirmen sichtbar*/}
        <MobileBar/>
        
      </div>
  );
}

export default App;
