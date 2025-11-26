import React from "react"
import { useSelector, useDispatch } from "react-redux"

export default function App() {
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()

  return (
    <div style={{ padding: 30 }}>
      <h1>Counter: {count}</h1>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
    </div>
  )
}
