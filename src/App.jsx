import "./App.css";
import "./Home.css"
import "./Counter.css"
import { Routes, Route } from "react-router";
import { lazy, Suspense } from 'react';


import Header from "./components/Header";
import Footer from "./components/Footer";

import ErrorBoundary from "./components/ErrorBoundary";

const Home = lazy(() => import('./pages/Home'));
const Todo = lazy(() => import('./pages/Todo'));
const CounterParent = lazy(() => import('./pages/PropsParent'));
const OTPVerification = lazy(() => import('./pages/OTPVerification'));
const ContextApiUsage = lazy(() => import('./pages/ContextApiUsage'));
const WeatherApp = lazy(() => import('./pages/WeatherApp'));
const NotFound = lazy(() => import('./pages/NotFound'));
const OtpVerified = lazy(() => import('./pages/OtpVerified'));
const AxiosPractice = lazy(() => import('./components/AxiosPractice'));


// importing all the components we created in the components folder to use in the app.jsx file

function App() {

  return (
    <>
      {/* adding header component */}

      <Header />
      <ErrorBoundary>
        <Suspense fallback={<div className="loading-container">
                <h2>Loading page...</h2>
                <p>Please wait...</p>
              </div>
            }
            >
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
      </Suspense>
      </ErrorBoundary>

      {/* adding footer component */}

      <Footer />

    </>
  );
}
export default App;