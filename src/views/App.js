import logo from './logo.svg';
import './App.scss';
import MyComponents from './example/MyComponents';
const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          DaxjfOl cố lên nào
        </p>

        <MyComponents />
      </header>
    </div>
  );
}

export default App;
