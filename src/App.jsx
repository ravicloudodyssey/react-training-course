import "./App.css";
import "./Home.css"
import "./Counter.css"
import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AxiosPractice from "./components/AxiosPractice";
import Home from "./pages/Home";
import Todo from "./pages/Todo";
import CounterParent from "./pages/PropsParent";
import OTPVerification from "./pages/OTPVerification";
import ContextApiUsage from "./pages/ContextApiUsage";
import WeatherApp from "./pages/WeatherApp";
import NotFound from "./pages/NotFound";
import OtpVerified from "./pages/OtpVerified";

import ErrorBoundary from "./components/ErrorBoundary";


// importing all the components we created in the components folder to use in the app.jsx file

function App() {

  return (
    <>
      {/* adding header component */}

      <Header />
      <ErrorBoundary>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/props" element={<CounterParent />} />
        <Route path="/to-do-app" element={<Todo />} />
        <Route path="/otp-validation" element={<OTPVerification />} />
        <Route path="/context-api" element={<ContextApiUsage />} />
        <Route path="/weather-api" element={<WeatherApp />} />
        <Route path="/axios" element={<AxiosPractice />} />
        <Route path="/otp-verified" element={<OtpVerified />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </ErrorBoundary>

      {/* adding footer component */}

      <Footer />

    </>
  );
}
export default App;