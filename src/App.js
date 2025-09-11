import 'bootstrap/dist/css/bootstrap.min.css';
import Dashboard from "./pages/Dashboard";
import Profil from "./pages/Profil";
import MyQuizzes from "./pages/MyQuizzes";
import ExplorePage from "./pages/Explore";
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/global.scss';
import {Route, Routes} from "react-router-dom";
import Layout from "./components/Layout"

function App() {
  return (
     
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Dashboard/>}></Route>
          <Route path="/profil" element={<Profil/>}></Route>
          <Route path="/meine-Quizzes" element={<MyQuizzes/>}></Route> 
          <Route path="/entdecke" element={<ExplorePage/>}></Route>
        </Route>
      </Routes>
        
  );
}

export default App;
