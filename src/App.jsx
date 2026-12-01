import { useState } from 'react'
import Scoreboard from './components/Scoreboard'
import CardGrid from './components/CardGrid'
import Card from './components/Card'
import './App.css'
import { shuffle } from './utils/shuffle'


export default function App() {

    const [ clickedIds, setClickedIds ] = useState([])
    const [ bestScore, setBestScore ] = useState(0)
    const [ cardGridArray, setCardGridArray ] = useState(createCardGridArray)

    function createCardGridArray() {
        const array = Array.from({length : 12}, (_, i) => i + 1);
        return shuffle(array)
    }

    function shuffleCardGridArray(array) {
        setCardGridArray(shuffle(array))
    }

    function resetGame() {
        setClickedIds([])
    }

    function loseGame() {
        setBestScore(Math.max(bestScore, clickedIds.length))
        resetGame()
    }

    function handleCardClick(clickedId) {

        shuffleCardGridArray(cardGridArray)

        if (clickedIds.includes(clickedId)) {
            loseGame()
            return
        } 

        setClickedIds([...clickedIds, clickedId])
    }
    
    return(
        <CardGrid arr={cardGridArray} onCardClick={handleCardClick}/>
    )
}