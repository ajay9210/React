import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { incrementCounter, decrementCounter } from '../redux/actions/profileActions';


function Home() {
    const counter = 0;
    const dispatch = useDispatch();
    const counterState = useSelector((state) => state.counter);
    const increaseValue = () => {
        // dispatch increment action
        dispatch(incrementCounter(counter));
        console.log("Increase button clicked");
    }

   const decrementValue = () => {
        // dispatch decrement action
        dispatch(decrementCounter(counterState)); 
        console.log(counterState);
    }

    return (
        <div>
            <h1>Home</h1>
  
  <div className="d-flex justify-content-center align-items-center">
                <button className="btn btn-secondary mt-3" onClick={increaseValue}>+</button>
                <div className="col-1">{counterState}</div>
               <button className="btn btn-secondary mt-3" onClick={decrementValue}>-</button>
            </div>
        </div>
    );
}

export default Home;