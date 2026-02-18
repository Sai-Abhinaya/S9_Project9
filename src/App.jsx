import { useState } from 'react'
import reactLogo from '/kiwi.svg'
import viteLogo from '/peach.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://viewspace.org/" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://www.skyroot.in/" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Hello</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          you <code>src/App.jsx</code> don't do this
        </p>
      </div>
      <p className="read-the-docs">
        check this out
      </p>
    </>
  )
}

export default App
