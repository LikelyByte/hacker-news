import { useState } from 'react'
import {Routes, Route, Navigate} from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/home/Home';
import New from '../pages/New/New';
import Best from '../pages/Best/Best';

import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={<Home/>} />
        <Route path="best" element={<Best />} />
        <Route path="new" element={<New />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
