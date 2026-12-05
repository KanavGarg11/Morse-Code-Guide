import styles from './base.module.css' ;
import Bulb from '../bulb/bulb' ;

function Base(props)
{
    return (
        <div className = {styles.base}>
            <div className = {`${styles.a} ${styles.row}`}>
                <div className = {`${styles.a1} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a2} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a3} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a4} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>START</span>
                    <Bulb type = "dot" mode = {(props.currentLetter) == "start"}/>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.a5} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a6} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a7} ${styles.cell}`}>
                </div>
                <div className = {`${styles.a8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.b} ${styles.row}`}>
                <div className = {`${styles.b1} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>O</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "o"}/>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>M</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "m"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b3} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>T</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "t"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b4} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b5} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>E</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "e"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b6} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>I</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "i"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b7} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>S</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "s"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.b8} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>H</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "h"}/>
                    <div className = {styles.left}></div>
                </div>
            </div>
            <div className = {`${styles.c} ${styles.row}`}>
                <div className = {`${styles.c1} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>Q</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "q"}/>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.c2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>G</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "g"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                </div>
                <div className = {`${styles.c3} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.c4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.c5} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.c6} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>U</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "u"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.c7} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>V</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "v"}/>
                    <div className = {styles.up}></div>
                </div>
                <div className = {`${styles.c8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.d} ${styles.row}`}>
                <div className = {`${styles.d1} ${styles.cell}`}>
                </div>
                <div className = {`${styles.d2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>Z</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "z"}/>
                    <div className = {styles.up}></div>
                </div>
                <div className = {`${styles.d3} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.d4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.d5} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.d6} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>F</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "f"}/>
                    <div className = {styles.up}></div>
                </div>
                <div className = {`${styles.d7} ${styles.cell}`}>
                </div>
                <div className = {`${styles.d8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.e} ${styles.row}`}>
                <div className = {`${styles.e1} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>Y</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "y"}/>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.e2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>K</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "k"}/>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.e3} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>N</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "n"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                </div>
                <div className = {`${styles.e4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.e5} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>A</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "a"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.e6} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>R</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "r"}/>
                    <div className = {styles.left}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.e7} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>L</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "l"}/>
                    <div className = {styles.left}></div>
                </div>
                <div className = {`${styles.e8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.f} ${styles.row}`}>
                <div className = {`${styles.f1} ${styles.cell}`}>
                </div>
                <div className = {`${styles.f2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>C</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "c"}/>
                    <div className = {styles.up}></div>
                </div>
                <div className = {`${styles.f3} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.f4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.f5} ${styles.cell}`}>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                </div>
                <div className = {`${styles.f6} ${styles.cell}`}>
                </div>
                <div className = {`${styles.f7} ${styles.cell}`}>
                </div>
                <div className = {`${styles.f8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.g} ${styles.row}`}>
                <div className = {`${styles.g1} ${styles.cell}`}>
                </div>
                <div className = {`${styles.g2} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>X</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "x"}/>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.g3} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>D</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "d"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                    <div className = {styles.left}></div>
                </div>
                <div className = {`${styles.g4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.g5} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>W</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "w"}/>
                    <div className = {styles.up}></div>
                    <div className = {styles.down}></div>
                    <div className = {styles.right}></div>
                </div>
                <div className = {`${styles.g6} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>P</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "p"}/>
                    <div className = {styles.left}></div>
                </div>
                <div className = {`${styles.g7} ${styles.cell}`}>
                </div>
                <div className = {`${styles.g8} ${styles.cell}`}>
                </div>
            </div>
            <div className = {`${styles.h} ${styles.row}`}>
                <div className = {`${styles.h1} ${styles.cell}`}>
                </div>
                <div className = {`${styles.h2} ${styles.cell}`}>
                </div>
                <div className = {`${styles.h3} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>B</span>
                    <Bulb type = "dot"  mode = {(props.currentLetter) == "b"}/>
                    <div className = {styles.up}></div>
                </div>
                <div className = {`${styles.h4} ${styles.cell}`}>
                </div>
                <div className = {`${styles.h5} ${styles.cell}`}>
                    <span style={{ fontWeight: 'bold' }}>J</span>
                    <Bulb type = "dash"  mode = {(props.currentLetter) == "j"}/>
                    <div className = {styles.up}></div> 
                </div>
                <div className = {`${styles.h6} ${styles.cell}`}>
                </div>
                <div className = {`${styles.h7} ${styles.cell}`}>
                </div>
                <div className = {`${styles.h8} ${styles.cell}`}>
                </div>
            </div>
        </div>
    )
} ;

export default Base ;