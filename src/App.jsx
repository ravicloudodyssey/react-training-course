import React from "react";  
import {ContextProvider} from './CounterContext';
import CounterDisplay from './CounterDisplay';
import CounterButtons from './CounterButtons';
import OTPVerification from './OTPVerification';

const App = ()=>{

  return(
        <div>
            <OTPVerification/>  
        </div>
  )
}
export default App;