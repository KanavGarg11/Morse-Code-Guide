import styles from './output.module.css' ;

function Output(props)
{
    return (
        <div className = {styles.frame}>
            <div className = {styles.heading}>
                OUTPUT
            </div>
            <div className = {styles.body}>
                <textarea className = {styles.textArea} value = {props.content} readOnly/>
            </div>
            <div className={styles.footer}>
                <button className={styles.clearBtn} onClick={props.onClear}>CLEAR</button>
            </div>
        </div>
    )
} ;

export default Output ;