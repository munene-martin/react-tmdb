import React from 'react'
import "./App.css"
import Navbar from './components/navbar/navbar'
import MoviesList from './components/MoviesList/MoviesList'

const App = () => {
  return (
    <div>
      <div className="app">
        <Navbar />
        <MoviesList />
      </div>

      <main className='main-content'>Main Content </main>

      <footer className='footer'>Footer Content </footer>
    </div>
  )
}

export default App 