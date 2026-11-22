import { useState } from 'react'
import Scoreboard from './components/Scoreboard'
import CardGrid from './components/CardGrid'
import Card from './components/Card'
import './App.css'


export default function App() {

    const [ clickedIds, setClickedIds ] = useState([])

    function handleCardClick(clickedId) {

        if (clickedIds.includes(clickedId)) {
            console.log("lose")
            return
        } 

        setClickedIds([...clickedIds, clickedId])
    }
    
    return(
        <CardGrid numberOfCards={12} onCardClick={handleCardClick}/>
    )
}