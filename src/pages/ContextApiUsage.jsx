import { CounterProvider } from "../context/CounterContext";
import CounterControls from "../components/CounterControls";
import CounterDisplay from "../components/CounterDisplay";
import CounterInfo from "../components/CounterInfo";

export default function ContextApiUsage() {
    return (
        <>
            <CounterProvider>
                <div className="counter-container">
                    <h1>Counter Application with Context API</h1>
                    <CounterDisplay />
                    <CounterControls />
                    <CounterInfo />
                </div>
            </CounterProvider>
            
            {/* Context providers - with child components */}
        </>
    )
}
