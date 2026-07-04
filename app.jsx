import HRMS from "./HRMS";

function App() {
  return <HRMS />;
}

export default App;import React from "react";
import ReactDOM from "react-dom/client";
import App from "HRMS.html";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);