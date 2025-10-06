import React, { useEffect, useState } from 'react'
import API from '../API'
const Player = () => {
    const playerImg = localStorage.getItem('Player') || "/player2.jpg"
    console.log(playerImg);
    const [data,SetData] = useState([])
    const id = JSON.parse(localStorage.getItem('UserData')).id
    useEffect(()=>{
        API.Strength(id).then((res)=>{
            console.log(res)
            SetData(res)
        })
    },[])
    const stats = [
        { label: 'Strength', value: data.Strength, icon: '💪' },
        { label: 'Attack', value: data.Attack, icon: '⚔️' },
        { label: 'Defense', value: data.Defense, icon: '🛡️' },
        { label: 'Health', value: data.Health, icon: '❤️' },
        { label: 'Income', value: data.Income, icon: '💰' }
    ]

    return (
        <div className='page-player'>
            <div className='player-profile'><img className='img-player' src={playerImg}/></div>
            <div className='box-Strength'>
                {stats.map((stat, index) => (
                    <div key={index} className='stat-item'>
                        {stat.icon} {stat.label}: 
                        <input type="range" min="0" max="100" value={stat.value} readOnly />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Player