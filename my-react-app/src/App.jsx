import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <h1 className="title">3D Image Gallery</h1>
        <div className="image-grid">
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHBDE9LBlB9ZnTZXwXAw1_keAOdVqOQ4-ZKIBl0_t4LA&s=10" alt="car" />
            <div className="layer">car</div>
          </div>
        </div>
       </div>
    </>
  )
}

export default App