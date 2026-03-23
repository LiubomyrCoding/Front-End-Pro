import React from 'react';
import { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
        }

    const decrement = () => {
        setCount(count - 1)
    }
    return (
        <div>
            <div>
                <h1>{count}</h1>
                <button onClick={increment} type="button" className="btn btn-outline-success">+</button>
                <button onClick={decrement} type="button" className="btn btn-outline-danger">-</button>
            </div>
        </div>
    );
};

export default Counter;