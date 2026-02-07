// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           HELLO WORLD
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React from "react";
//import CounterFunction from "./Components/CounterFunction";
import CounterClass from "./Components/Counter";
function App(){
  return (
    <div>
      <h1>My First CRA Component</h1>
      <CounterClass/>
    </div>
  );
}
export default App;
