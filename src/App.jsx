import { useState } from 'react'
import './App.css'
import './styles/style.css'
import ScoreBoard from './components/scoreBoard'
import ImageCards from './components/imageCards';
export default function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  return (
    <div>
      <ScoreBoard score = {score} bestScore = {bestScore} />
      <ImageCards score = {score} bestScore = {bestScore} setScore = {setScore} setBestScore = {setBestScore} />
    </div>
  )
}

