import { useEffect, useState } from 'react';

export default function ImageCards({score, setScore, bestScore, setBestScore}){
    const [pokemon, setPokemon] = useState([]);
    const [isClicked, setIsClicked] = useState([]);

    useEffect(()=>{
        fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
        .then(response=> response.json())
        .then(data =>{
            const promises = data.results.map(pokemon=>{
                return(
                    fetch(pokemon.url)
                    .then(response=>response.json())
                )
            })
            Promise.all(promises)
            .then(array =>setPokemon(array))
        })
    }, [])

    function shuffle(array) {
        const shuffled = [...array]; 
        for (let i = shuffled.length - 1; i > 0; i--) {
    
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    function handleCardClick(id){
        if(!isClicked.includes(id)){
            setIsClicked((prev)=>{
                return[...prev, id]
            });
            setScore((prev)=> prev+1);
            let curScore = score + 1;
            if(curScore>bestScore){
                setBestScore(curScore);
            }
        }else{
            setScore(0);
            setIsClicked([]);
        }
        const shuffled = shuffle(pokemon)
        setPokemon(shuffled);
    }
    return(
        <div className='main'>
            {pokemon.map(poke=>{
                return(
                    <div key={poke.id} onClick={()=> handleCardClick(poke.id)} className='cards'>
                        <img src={poke.sprites.front_default} />
                        <p>{poke.name}</p>
                    </div>
                )
            })}
        </div>
    )
}