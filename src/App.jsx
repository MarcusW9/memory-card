import { useState } from 'react'
import Scoreboard from './components/Scoreboard'
import CardGrid from './components/CardGrid'
import Card from './components/Card'
import './App.css'
import { shuffle } from './utils/shuffle'


export default function App() {

    
    const [ currentGameState, setCurrentGameState ] = useState('playing')
    const [ clickedIds, setClickedIds ] = useState([])
    const [ bestScore, setBestScore ] = useState(0)
    const [ cardGridArray, setCardGridArray ] = useState(createCardGridArray)
    const scoreBoardScore = clickedIds.length

    function createCardGridArray() {
        const array = Array.from({length : 12}, (_, i) => i + 1);
        return shuffle(array)
    }

    function shuffleCardGridArray(array) {
        setCardGridArray(shuffle(array))
    }

    function resetGame() {
        setClickedIds([])
        setCurrentGameState('playing')
    }

    function loseGame() {
        setBestScore(Math.max(bestScore, clickedIds.length))
        setCurrentGameState('lose')
    }

    function winGame(currentScore) {
        setBestScore(Math.max(bestScore, currentScore))
        setCurrentGameState('win')
    }

    function handleCardClick(clickedId) {

        if (currentGameState !== 'playing') {
            return
        }

        shuffleCardGridArray(cardGridArray)

        if (clickedIds.includes(clickedId)) {
            loseGame()
            return
        } 

        const currentClickedIds = [...clickedIds, clickedId]
        setClickedIds(currentClickedIds)

        if (currentClickedIds.length === cardGridArray.length) {
            winGame(currentClickedIds.length)
        }
    }

    function handleResetBtnClick() {
        resetGame()
    }
    
    return(
        <div>
            <div className='gameHeading'>
                <h1 className='name'>Memory Game</h1>
                <Scoreboard currentScore={scoreBoardScore} bestScore={bestScore}/>
                <div className='gameMessage'> 
                    { currentGameState === 'playing' ? (
                        <p>Remember which cards you've clicked and click the others!</p>
                        ) : currentGameState === 'lose' ? (
                        <p>You lose!</p> 
                        ) : currentGameState === 'win' ? ( 
                        <p>You win!</p>
                        ) : null
                    }
                </div>
            </div>
            <button onClick={handleResetBtnClick}>Reset</button>
            <CardGrid arr={cardGridArray} onCardClick={handleCardClick}/>
        </div>
    )
}