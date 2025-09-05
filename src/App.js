import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import './styles/global.scss';
import {Route, Router, Routes} from "react-router-dom";

function App() {
  return (
      <div>
        <Sidebar/>
        <div>
          <Routes>
            <Route path="/" element={<Dashboard/>}></Route>
          </Routes>
        </div>
      </div>
  );
}

export default App;
