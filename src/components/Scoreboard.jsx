
export default function Scoreboard({currentScore, bestScore}) {

  return(
    <div className="score-container">
      <div>
        <p>Current Score</p>
        <p>{currentScore}</p>
      </div>
      <div>
        <p>Best Score</p>
        <p>{bestScore}</p>
      </div>
    </div>
  )
}