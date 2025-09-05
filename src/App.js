import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Button} from "react-bootstrap"
import './styles/global.scss';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Button className="btn" variant="primary">button</Button>
      </header>
    </div>
  );
}

export default App;
