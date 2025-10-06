import React from 'react'
import API from '../API'

const Setting = () => {
  const storedData = JSON.parse(localStorage.getItem('UserData'))
  const volume = (e)=>{
        localStorage.setItem('volume',e.target.value)
  }
  return (
    <div className='Sitting'>
      <div className='Sitting-Profile'>
        <div>
            <img src='/player2.jpg'/>
            <button>change img profile</button>
        </div>
        <div><label className='label'>id : {storedData ? storedData.id : "Undifine"}</label></div>
        <div><label className='label'>name : {storedData ? storedData.name : "Undifine"}</label></div>
        <div><label className='label'>Email : {storedData ? storedData.Email : "Undifine"}</label></div>
        <div><label className='label'>password : {storedData ? storedData.PassWord : "Undifine"}</label><button>change password</button></div>

      </div>
      <div className='Setting-musec'>
            <div><label>mute musec</label><button>mute</button><label>crtl + m</label></div>
            <div><label>edit value musec</label><input type='range' min={0} max={100} onChange={(e)=>volume(e)} /></div>
      </div>
    </div>
  )
}

export default Setting
