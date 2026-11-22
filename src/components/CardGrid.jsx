import Card from "./Card.jsx"




export default function CardGrid({numberOfCards, onCardClick}) {
  
  const arr = Array.from({length: numberOfCards}, (_, i) => i + 1)
  const url = `https://pokeapi.co/api/v2/pokemon/`

  return(
    <section className="card-grid">
      { arr.map(
        el => <Card key={el} url={`${url}${el}`} onCardClick={() => onCardClick(el)}/>
      )}
    </section>
  )
}


