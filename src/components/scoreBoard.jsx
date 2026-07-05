export default function ScoreBoard(props){
    return(
        <div>
            <h2>Score: {props.score} </h2>
            <h2>Best Score: {props.bestScore} </h2>
        </div>
    )
}