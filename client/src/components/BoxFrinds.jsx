import React, { useEffect, useState } from 'react'
import API from "../API"
const BoxFrinds = () => {
    const [hoveredFriend, setHoveredFriend] = useState(null)
    const [posTop,SetPosTop] = useState('')
    const [ViewFr,SetViewFr] = useState('Frends')
    const [searchTerm, setSearchTerm] = useState("");
    const [data,SetData] = useState([])
    const [HisFrind,SetHisFrind] = useState("")
    const [Invit,SetInvit] = useState([])
    
    const Frind = ()=>{
        if (data[0]) {
            return(
                data[1].map((e,key)=><div key={key} className='Frind' onMouseEnter={(e)=>{setHoveredFriend(key),SetPosTop(e.currentTarget.getBoundingClientRect())}} >{e}</div>)
            )
        }else{
            return(
                <div className='no-friends'>No Friends Found</div>
            )
        }
    }
    const invitation = ()=>{
        API.Invit().then((res)=>{
            SetInvit(res)
        })
        if (Invit[0]) {
            return(
                Invit[1].map((e,key)=><div key={key} className='Frind' ><button className='BtnInvit' onClick={()=>{API.RemoveInvit(key),invitation()}}>⛔️</button>{e}<button className='BtnInvit' onClick={()=>{API.AddFrend(key),invitation()}}>✅</button></div>)
            )
        }else{
            return(
                <div className='no-friends'>Not Found Invitation</div>
            )
        }
    }
    useEffect(()=>{
        const Storgfe = JSON.parse(localStorage.getItem("UserData"))
        API.Frinds(Storgfe.id).then((res)=>{
            SetData(res)
        }).catch((err)=>{
            console.log(err)
        })
    },[])
    const sherch = ()=>{
        if (data[0]) {
            const data = data[1]
            const DataFill = data.reduce((acc,name,index)=>{
                if (name.toLowerCase().includes(searchTerm.toLowerCase())) {
                    acc.push({name:name,index:index})
                }
                return acc
            },[])
            return(
                DataFill.map((data,key)=><div key={key} className='Frind' onMouseEnter={(e)=>{setHoveredFriend(data.index),SetPosTop(e.currentTarget.getBoundingClientRect())}} >{data.name}</div>)
            )
        }else{
            return(
                <div className='no-friends'>No Friends Found</div>
            )
        }
    }
    const DataBox = () => {
        if (hoveredFriend) {
            const num = hoveredFriend
            API.HisFrind(num).then((res)=>{
                SetHisFrind(res)
            })
            return (
                <div className='DataFrind' style={{ top: posTop.top }}>
                    <h4>{data[1][hoveredFriend]}</h4>
                    <p>Data: {HisFrind[1]}</p>
                </div>
            )
        }
        return null
    }
    useEffect(()=>{
        Frind()
        invitation()
    },[])
  return (
    <div onMouseLeave={()=>setHoveredFriend(null)}>
        <div className='BoxFrinds' >
        <div className='Search'>
            <input className='input' value={searchTerm} onChange={(e)=>{setSearchTerm(e.target.value),SetViewFr("search")}} required placeholder='Enter name friend here'/>
            <button className='search-btn'>Search</button>
        </div>
        <div className='boxTyFr'>
            <button className='BtnTyFr' onClick={()=>SetViewFr("Frends")}>Frends</button>
            <button className='BtnTyFr' onClick={()=>SetViewFr("Invitation")}>invitation</button>
        </div>
        <div className='friends-list'>
            {ViewFr == "Frends" ? Frind() :ViewFr == "Invitation" ? invitation() : sherch()}
        </div>
        </div>
        {DataBox()}
    </div>
  )
}

export default BoxFrinds