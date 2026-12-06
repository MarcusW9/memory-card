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

  const [ fetchPhase, setFetchPhase ] = useState('Loading')  

  const currentController = useRef(null)

  const pokeFetch = async (url) => {

    setFetchPhase('Loading')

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

      setFetchPhase('Success')
      
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log('Fetch aborted')
        return;
      }
      setFetchPhase('Error')
      console.error('Fetch failed:', error);
    }
  }

  useEffect(() => {
    pokeFetch(url)
    return () => currentController.current.abort()
  }, [url])

  return(
    <button className='card' onClick={onCardClick} disabled={fetchPhase !== 'Success'}>

      {fetchPhase === 'Loading' && <span>Loading</span>}
      
      {fetchPhase === 'Success' && (
        <Fragment>
          <span className='card-pokemon-name'>{cardContent.name}</span>
          <span className='card-main-body'>
            <img src={cardContent.imageURL} alt="" />
            <span className='card-pokemon-types'>
              {cardContent.types.map(t => <span key={t}>{t}</span>)}
            </span>
          </span>
        </Fragment>
      )}

      {fetchPhase === 'Error' && <span>Couldn't load this card</span>}
      
    </button>
  )
}
