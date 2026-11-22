import { Fragment, useState, useEffect, useRef } from 'react'
  


export default function Card({url, onCardClick}) {

  const [ cardState, setCardState ] = useState({ 
    clicked : true,
  })

  const [ cardContent, setCardContent] = useState({ 
    name : "",
    imageURL : "",
    types: [],
  })
    

  const currentController = useRef(null)

  const pokeFetch = async (url) => {

    if (currentController.current) {
      currentController.current.abort();
    }

    currentController.current = new AbortController();

    try {
      const dataResponse = await fetch(url, {
        signal : currentController.current.signal
      });
      if (!dataResponse.ok) throw new Error(`HTTP ${dataResponse.status}`)

      const returnPokeData = await dataResponse.json() 
      setCardContent(prev => ({
        ...prev, 
        name : returnPokeData.name, 
        imageURL : returnPokeData.sprites.front_default,
        types: returnPokeData.types.map(t => t.type.name)
      }))
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log('Fetch aborted')
        return;
      }
      console.error('Fetch failed:', error);
    }
  }

  useEffect(() => {
    pokeFetch(url)
    return () => currentController.current.abort()
  }, [url])

  return(
    <div className='card' onClick={onCardClick}>
      <h1>{cardContent.name}</h1>
      <div>
        <img src={cardContent.imageURL} />
        <ul>
        {cardContent.types.map(t => <li key={t}>{t}</li>)}
        </ul>
      </div>
      
    </div>
  )
}
