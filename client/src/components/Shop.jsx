import React, { useEffect, useState } from 'react'
import API from '../API'
const ShopT = () => {
    const [data,SetData] = useState([])
    useEffect(()=>{
        API.Shop().then((res)=>{
        SetData(res)
        console.log(res)
    }).catch((err)=>{
        console.log(err)
    })
    },[])
    const ShopAcc = data[0]
    const renderShop = () => {
        if (ShopAcc) {
            return (
                <div className="shop-container">
                    <h1 className="shop-title">🛒 Shop</h1>
                    {data[1].map((offer, offerIndex) => (
                        <div key={offerIndex} className="offer-section">
                            <h2 className="offer-title">{offer.type} {offerIndex + 1}</h2>
                            <div className="items-grid">
                                {offer.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="item-card" style={{
                                        background: item.background === 'dark' ? 'linear-gradient(135deg, #333, #111)' :  item.background,
                                        color: item.color === 'green' ? '#4CAF50' : item.color === 'bleu' || item.color === 'blue' ? '#2196F3' : item.color
                                    }}>
                                        <div className="item-icon" style={{ color: item.color === 'green' ? '#4CAF50' : item.color === 'bleu' || item.color === 'blue' ? '#2196F3' : item.color }}>
                                            {item.icon ? item.icon : '🎁'}
                                        </div>
                                        <h3 className="item-name">{item.item1 || 'Item'}</h3>
                                        <div className="item-details">
                                                {item && <p key={item.prix} className="item-detail"><strong>{"prix"}:</strong> {item.prix}</p>}

                                        </div>
                                        <button className="buy-btn" onClick={()=>alert("buy succussfly")}>Buy Now</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )
        } else {
            return <div className="no-items">No items available at the moment!</div>
        }
    }
    return (
        <div className="shop-page">
            {renderShop()}
        </div>
    )
}

export default ShopT