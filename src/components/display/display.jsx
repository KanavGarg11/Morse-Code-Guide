import styles from './display.module.css' ;
import Bulb from '../bulb/bulb.jsx' ;

function Display(props)
{
    return (
        <div className = {styles.frame}>
            <Bulb mode = {props.mode} type = "dash"/>
            <div className = {styles.letter}>{props.current}</div>
        </div>
    )
} ;

export default Display ;