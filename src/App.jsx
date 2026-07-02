import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import {LoginForm} from './components/LoginForm.jsx'
import {Clock} from './components/Clock.jsx'
import './App.css'





function App() {

  return (
    <>
      <p>Hello, welocme to my website</p>
      <LoginForm />
      <Clock />
    </>
  )
}

export default App