
export default function Scoreboard({currentScore, bestScore}) {

  return(
    <div className="score-container">
      <div role="group" aria-label="Current Score">
        <p>Current Score: </p>
        <p>{currentScore}</p>
      </div>
      <div role="group" aria-label="Best Score">
        <p>Best Score: </p>
        <p>{bestScore}</p>
      </div>
    </div>
  )
}