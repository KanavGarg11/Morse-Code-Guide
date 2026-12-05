import styles from './bulb.module.css' ;

function Bulb(props)
{
    return (
        <div className={`${styles[props.mode || false]} ${styles[props.type || "dot"]}`}>

        </div>
    )
} ;

export default Bulb ;