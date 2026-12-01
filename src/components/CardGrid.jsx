import Card from "./Card.jsx"




export default function CardGrid({arr, onCardClick}) {
  
  const url = `https://pokeapi.co/api/v2/pokemon/`

  return(
    <section className="card-grid">
      { arr.map(
        el => <Card key={el} url={`${url}${el}`} onCardClick={() => onCardClick(el)}/>
      )}
    </section>
  )
}


