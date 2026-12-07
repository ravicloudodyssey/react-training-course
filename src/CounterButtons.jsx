import {useContext} from 'react';
import {CounterContext} from './CounterContext';

const CounterButtons = () => {
    const {dispatch} = useContext(CounterContext);

    return (
        <div>
            <button onClick={() => dispatch({type: 'INCREMENT'})}>Increment</button><br/>
            <button onClick={() => dispatch({type: 'DECREMENT'})}>Decrement</button><br/>
            <button onClick={() => dispatch({type: 'RESET'})}>Reset</button><br/>
        </div>
    );
}

export default CounterButtons;