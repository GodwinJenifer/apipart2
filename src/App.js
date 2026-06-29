
import "./App.css";
import Footer from "./component/footer";
import Head from "./component/header";
import Login from "./login/login";
import Home from './page/home';


function App() {
  return (
    <div className="App">
      <Login></Login>
      {/* <Head></Head>
      <Home></Home>
      <Footer></Footer> */}
    </div>
  );
}

export default App;
