import { useState } from 'react'
import './App.css'
import {GetBreedsList, GetDogsByBreed} from './utils/dogs.js'
GetBreedsList().then(console.log);
GetDogsByBreed('Akita').then(console.log)
function App() {
  return <h1></h1>

  
  
}
export default App
