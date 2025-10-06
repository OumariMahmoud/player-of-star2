import React, {  useState } from 'react'
import { useNavigate } from 'react-router-dom'

const GameOfLine = () => {
    const [view, SetView] = useState('type')
    const [TypeGame,STG] = useState('')
    const [Nev,SNG] = useState('') 
    const navigate = useNavigate()
    if (Nev) {
        navigate("/wordGame", {
            state: {
                TypeGame: TypeGame,
                Nev: Nev,
            }
        });
    }
    const changeView = () => {
        if (view =="type") {
            return (
                <div className='game-types'>
                    <h1 className="types-title">Choose Game Type</h1>
                    <div className='Type-de-game'>
                        <div className="game-type-card" onClick={() => {alert('Starting Fighting Mode'),STG("Fighting"),SetView('modele')}}>
                            <div className="type-icon">⚔️</div>
                            <h3>Fighting</h3>
                            <p>Battle against enemies</p>
                        </div>
                        <div className="game-type-card" onClick={() => {alert('Starting Collecting Stars Mode'),STG('Collecting'),SetView('modele')}}>
                            <div className="type-icon">⭐</div>
                            <h3>Collecting Stars</h3>
                            <p>Gather stars and treasures</p>
                        </div>
                    </div>
                </div>
            )
        }else if (view === "modele") {
            return (
                <div className="game-offline">
                    <h1 className="game-title">Offline Game Modes</h1>
                    <div className="modes-container">
                        <div className="mode-card" onClick={() => {alert('Starting Easy Mode'),SNG('Easy')}}>
                            <div className="mode-icon">🟢</div>
                            <h3>Easy Mode</h3>
                            <p>Perfect for beginners</p>
                        </div>
                        <div className="mode-card" onClick={() => {alert('Starting Medium Mode'),SNG('Medium')}}>
                            <div className="mode-icon">🟡</div>
                            <h3>Medium Mode</h3>
                            <p>Balanced challenge</p>
                        </div>
                        <div className="mode-card" onClick={() => {alert('Starting Hard Mode'),SNG('Hard')}}>
                            <div className="mode-icon">🔴</div>
                            <h3>Hard Mode</h3>
                            <p>For experienced players</p>
                        </div>
                    </div>
                </div>
            )
        }
    }
    return (
        <div>
            {changeView()}
        </div>
    )
}

export default GameOfLine