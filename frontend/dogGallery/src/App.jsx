import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router"

import { MainPage } from './components/MainPage'
import { Navbar } from "./components/Navbar"

import { BrowseGallery } from "./components/BrowseGallery"
import { AllUsersList } from "./components/AllUsersList"
import { Favourites } from "./components/Favourites"
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Routes>
        <Route index element={<MainPage />} />
        <Route path="users" element={<AllUsersList setSelectedUser={setSelectedUser} />} />
        <Route path="gallery" element={<BrowseGallery currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
        <Route path="favourites/:user_id?" element={<Favourites currentUser={currentUser} setCurrentUser={setCurrentUser} selectedUser={selectedUser} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App