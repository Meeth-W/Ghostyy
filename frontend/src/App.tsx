import "./index.css"
import { Routes, Route, Navigate } from "react-router-dom"

import { Footer } from "./components/Footer"
import { Header } from "./components/Header"

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Header at the top */}
      <Header />

      {/* Routed content in the middle, expands as needed */}
      <main className="flex-grow">
        <Routes>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* Footer anchored at the bottom */}
      <Footer />
    </div>
  )
}

export default App