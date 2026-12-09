import "./App.css";
import "./Counter.css"
import { useState, useEffect } from "react";
// import { CounterProvider } from "./context/CounterContext";
// import Header from "./components/Header";
// import ProductList from "./components/ProductList";
// import OrderDetail from "./components/OrderDetail";
// import CustomerDetail from "./components/CustomerDetail";
// import Party from "./components/Party";
// import Footer from "./components/Footer";
// import Todo from "./pages/Todo";
// import CounterControls from "./components/CounterControls";
// import CounterDisplay from "./components/CounterDisplay";
// import CounterInfo from "./components/CounterInfo";
// import OTPVerification from "./components/OTPVerification";
// import SearchBar from "./components/SearchBar";
// import WeatherCard from "./components/WeatherCard";
// import WeatherDetails from "./components/WeatherDetails";
import AxiosPractice from "./components/AxiosPractice";




// importing all the components we created in the components folder to use in the app.jsx file

function App() {

  // // creating a javascript object with properties for product, customer and order details
  // // we can also create objects in data.jsx too and import in app.jsx

  // const product = {
  //   Name: "Iphone 17",
  //   Brand: "Apple",
  //   Stock: 50,
  //   color: "Lavender",
  //   Price: 92000,
  //   Category: "Electronics",
  //   Description: "The iPhone 17 is the latest flagship smartphone from Apple",
  // };

  // // customer array with multiple customer objects 

  // const customer = [
  //   {
  //     id: 1,
  //     Name: "Cloud Odyssey",
  //     Email: "cloud.odyssey@example.com",
  //     Location: "Bangalore",
  //   },
  //   {
  //     id: 2,
  //     Name: "Commerce Cloud",
  //     Email: "commerce.cloud@example.com",
  //     Location: "Hydrabad",
  //   },
  //   {
  //     id: 3,
  //     Name: "Marketing Cloud",
  //     Email: "marketing.cloud@example.com",
  //     Location: "Chennai",
  //   }
  // ]


  // const order = {
  //   OrderID: 12345,
  //   Product: "Iphone 17",
  //   Quantity: 1,
  //   TotalPrice: 92000,
  //   status: "Delivered"
  // };

  // const party = {
  //   Partyid: 14567,
  //   PartyName: "SunDown",
  //   PartyVenue: "Bangalore",
  //   PartyTime: "7:30 PM",
  //   PartyGuest: "Tim cook"
  // }


  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (location) {
      document.title = `Weather in ${location.name}`;
    } 
    else {
      document.title = 'Weather Forecast';
    }
  }, [location]);

  return (
    <>

      {/* adding header component */}

      {/* <Header 
      Sundown={party}/> */}

      {/* <Todo /> */}

      {/* <Party 
      Sundown={party} /> */}

      {/* <div className="app-container">   

        <ProductList
          Name={product.Name}
          Brand={product.Brand}
          Stock={product.Stock}
          color={product.color}
          Price={product.Price}
          Category={product.Category}
        // Description={product.Description}

        //  passing the props to the product list child component
        //  here I have commented the description prop im not sending this to child component that's why we cant see the description in the UI.
        //  the left side Name is the Prop and the Product.Name is the value we are passing to the prop
        //  for Customer Details Component we use Map function to iterate over the customer array
        //  passing the props to the order detail child component
        />

        <CustomerDetail customer={customer} />   
      
        <OrderDetail
          OrderI={order}
          // Product={order.Product}
          // Quantity={order.Quantity}
          // status={order.status}
           />

      </div> */}

      {/* <CounterProvider>
        <div className="counter-container">
          <h1>Counter Application with Context API</h1>
          <CounterDisplay />
          <CounterControls />
          <CounterInfo />
        </div>
      </CounterProvider> */}

      {/* Context providers - with child components */}

      {/* <OTPVerification /> */}

      {/* <OTPVerification /> */}

      {/* <div className="weather-app">
        <h1>Weather Forecast</h1>
        <p className="subtitle">Discover the weather in your city</p>

        <SearchBar
          setLocation={setLocation}
          setWeather={setWeather}
          setLoading={setLoading}
          setError={setError}
          loading={loading}
        />

        {loading && <p>Fetching weather...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && weather &&(
          <WeatherCard
            weather={weather}
            city={location?.name}
          />
        )}

        <WeatherDetails 
        weather={weather} />

      </div> */}

      <AxiosPractice />

      {/* adding footer component */}

      {/* <Footer /> */}

    </>
  );
}
export default App;