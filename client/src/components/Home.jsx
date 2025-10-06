import React from 'react'
import BoxFrinds from './BoxFrinds'
import Player from './Player'
import { Link } from 'react-router-dom'
const Home = () => {
  
  return (
    <div>
      <div className='Frinds'>
        <BoxFrinds/>
      </div>
      <Link to="/shop"><div className='shop'></div></Link>
      <div className='Player'><Player/></div>
      <Link to='/setting'><div className='Setting'></div></Link>
      <div className="game-mod">
        <div className="game-mod-title">Game Mode</div>
        <div className="game-mod-sections">
          <div className="game-mod-section">
            <div className="game-mod-icon"></div>
            <div className="game-mod-section-title">Online</div>
            <div className="game-mod-section-desc">Play with others in real time!</div>
          </div>
          <Link to="/GameOfLine">
            <div className="game-mod-section offline">
            <div className="game-mod-icon"></div>
            <div className="game-mod-section-title">Offline</div>
            <div className="game-mod-section-desc">Play solo and train your skills!</div>
          </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home