import { useState } from 'react'
import './App.css'
import ClearButton from './ClearButton'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <ClearButton name={'Patrick'}/>
      </section>
    </>
  )
}

export default App
