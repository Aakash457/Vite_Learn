import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";

import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentCard from "./components/student";
import { USERS } from "./data/data";
import Counter from "./components/counter/Counter";

function App() {
  return (
    <div>
      <Header />
      {/* <h1>React Project</h1>
      <h2>Created and managed by Aakash</h2>
      <h3>Thank you for visiting my website</h3> */}
      <StudentCard />

      <Counter />
      <Footer />
    </div>
  );
}

export default App;
