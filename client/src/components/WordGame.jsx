import React, { useState, useEffect } from 'react'
import { useLocation } from "react-router-dom";
import API from '../API';
const WordGame = () => {
    const location = useLocation();
    const {Nev,TypeGame} = location.state
    const {numberWord} = location.state || Math.floor(Math.random() * 3) + 1
    const [PlayerPo, setPlayerPo] = useState({x: 50, y: 0})
    const [isJumping, setIsJumping] = useState(false)
    const [settings, setSettings] = useState({numBarriers: 5, moveSpeed: 5, jumpHeight: 20})

    const [PosBarr, setPosBarr] = useState([])
    const [enemies, setEnemies] = useState([])
    const [bullets, setBullets] = useState([])
    const [enemyBullets, setEnemyBullets] = useState([])
    const [gameState, setGameState] = useState('playing') // 'playing', 'won', 'lost'

    // Set settings based on difficulty
    useEffect(() => {
        let numBarriers, moveSpeed, jumpHeight;
        if (Nev === 'Easy') {
            numBarriers = 3;
            moveSpeed = 3;
            jumpHeight = 15;
        } else if (Nev === 'Medium') {
            numBarriers = 5;
            moveSpeed = 5;
            jumpHeight = 20;
        } else if (Nev === 'Hard') {
            numBarriers = 7;
            moveSpeed = 7;
            jumpHeight = 25;
        } else {
            numBarriers = 5;
            moveSpeed = 5;
            jumpHeight = 20;
        }
        setSettings({ numBarriers, moveSpeed, jumpHeight });
    }, [Nev]);

    // Initialize barriers once
    useEffect(() => {
        const barriers = {width:20, height: 4, number: settings.numBarriers}
        const barr = []
        for (let index = 0; index < barriers.number; index++) {
            if (index == 0) {
                const x = 90
                const y = Math.floor(Math.random() * 100) + 1
                barr.push({x,y})
            }else{
                const x = barr[index-1].x - 10
                var y = barr[index-1].y >50 ? barr[index-1].y + Math.floor(Math.random() * 20) + 1 : barr[index-1].y - Math.floor(Math.random() * 20) + 1
                if (y<=0) {
                    y = 100+y
                  }else if (y>=100) {
                    y = 100-y/2
                }
                barr.push({x,y})
            }
        }
        setPosBarr(barr)

        // Initialize enemies
        const enemyList = []
        for (let i = 0; i < 3; i++) {
            const x = Math.floor(Math.random() * 80) + 10 // 10-90%
            const y = Math.floor(Math.random() * 80) + 10 // 10-90%
            let strength = 1
            if (Nev === 'Medium') strength = 2
            else if (Nev === 'Hard') strength = 3
            enemyList.push({x, y, strength, id: i})
        }
        setEnemies(enemyList)
    }, [settings])

    // Check collision with enemies
    useEffect(() => {
        const playerLeft = PlayerPo.x
        const playerRight = PlayerPo.x + 10
        const playerBottom = PlayerPo.y
        const playerTop = PlayerPo.y + 15
        enemies.forEach(enemy => {
            const enemyLeft = enemy.x
            const enemyRight = enemy.x + (5 + enemy.strength)
            const enemyBottom = enemy.y
            const enemyTop = enemy.y + (5 + enemy.strength)
            if (playerRight > enemyLeft && playerLeft < enemyRight && playerTop > enemyBottom && playerBottom < enemyTop) {
                // Collision, remove enemy
                setEnemies(prev => prev.filter(e => e.id !== enemy.id))
            }
        })
    }, [PlayerPo, enemies])

    // Move bullets
    useEffect(() => {
        const interval = setInterval(() => {
            setBullets(prev => prev.map(b => {
                if (b.direction === 'up') return { ...b, y: b.y + 2 }
                if (b.direction === 'left') return { ...b, x: b.x - 2 }
                if (b.direction === 'right') return { ...b, x: b.x + 2 }
                return b
            }).filter(b => b.y < 100 && b.x > -10 && b.x < 110))
        }, 50)
        return () => clearInterval(interval)
    }, [])

    // Move enemy bullets
    useEffect(() => {
        const interval = setInterval(() => {
            setEnemyBullets(prev => prev.map(b => ({ ...b, y: b.y - 2 })).filter(b => b.y > -10))
        }, 50)
        return () => clearInterval(interval)
    }, [])

    // Check bullet-enemy collisions
    useEffect(() => {
        setBullets(prevBullets => {
            return prevBullets.filter(bullet => {
                const hitEnemy = enemies.find(enemy => {
                    const bulletLeft = bullet.x
                    const bulletRight = bullet.x + 1 // assume bullet width 1%
                    const bulletBottom = bullet.y
                    const bulletTop = bullet.y + 2 // assume height 2%
                    const enemyLeft = enemy.x
                    const enemyRight = enemy.x + (5 + enemy.strength)
                    const enemyBottom = enemy.y
                    const enemyTop = enemy.y + (5 + enemy.strength)
                    return bulletRight > enemyLeft && bulletLeft < enemyRight && bulletTop > enemyBottom && bulletBottom < enemyTop
                })
                if (hitEnemy) {
                    setEnemies(prev => prev.filter(e => e.id !== hitEnemy.id))
                    return false // remove bullet
                }
                return true
            })
        })
    }, [bullets, enemies])

    // Check enemy bullet-player collisions
    useEffect(() => {
        enemyBullets.forEach(bullet => {
            const bulletLeft = bullet.x
            const bulletRight = bullet.x + 1
            const bulletBottom = bullet.y
            const bulletTop = bullet.y + 2
            const playerLeft = PlayerPo.x
            const playerRight = PlayerPo.x + 10
            const playerBottom = PlayerPo.y
            const playerTop = PlayerPo.y + 15
            if (bulletRight > playerLeft && bulletLeft < playerRight && bulletTop > playerBottom && bulletBottom < playerTop) {
                setGameState('lost')
            }
        })
    }, [enemyBullets, PlayerPo])

    // Check win condition
    useEffect(() => {
        if (enemies.length === 0 && gameState === 'playing') {
            setGameState('won')
        }
    }, [enemies, gameState])

    // Move enemies towards player and make them shoot
    useEffect(() => {
        const interval = setInterval(() => {
            setEnemies(prev => prev.map(enemy => {
                const dx = PlayerPo.x - enemy.x
                const dy = PlayerPo.y - enemy.y
                const distance = Math.sqrt(dx * dx + dy * dy)
                if (distance > 0) {
                    const speed = 0.5 // enemy speed
                    const moveX = (dx / distance) * speed
                    const moveY = (dy / distance) * speed
                    return {
                        ...enemy,
                        x: Math.max(0, Math.min(95, enemy.x + moveX)),
                        y: Math.max(0, Math.min(95, enemy.y + moveY))
                    }
                }
                return enemy
            }))

            // Make enemies shoot occasionally
            setEnemies(prev => prev.map(enemy => {
                if (Math.random() < 0.02) { // 2% chance per interval
                    const newBullet = {
                        x: enemy.x + (5 + enemy.strength) / 2,
                        y: enemy.y - 2,
                        id: Date.now() + Math.random()
                    }
                    setEnemyBullets(prevBullets => [...prevBullets, newBullet])
                }
                return enemy
            }))
        }, 100)
        return () => clearInterval(interval)
    }, [PlayerPo])

    const ShowBarr = ()=>{
        return (
            PosBarr.map((e, index)=><div key={index} className='Barr' style={{ top: `${e.x}%`, right: `${e.y}%`, position: "absolute" }}></div>)
        )
    }

    const ShowEnemies = ()=>{
        return (
            enemies.map((e)=><img key={e.id} className='enemy' src="/enemy.png" style={{ left: `${e.x}%`, bottom: `${e.y}%`, position: "absolute", width: `${5 + e.strength}%`, height: `${5 + e.strength}%` }} />)
        )
    }

    const ShowBullets = ()=>{
        return (
            bullets.map((b)=><div key={b.id} className='bullet' style={{ left: `${b.x}%`, bottom: `${b.y}%`, position: "absolute" }}></div>)
        )
    }

    const ShowEnemyBullets = ()=>{
        return (
            enemyBullets.map((b)=><div key={b.id} className='enemy-bullet' style={{ left: `${b.x}%`, bottom: `${b.y}%`, position: "absolute" }}></div>)
        )
    }

    const Player = ()=>{
        return (
            <img className='player-game' style={{ left: `${PlayerPo.x}%`, bottom: `${PlayerPo.y}%`, position: "absolute" }} src={localStorage.getItem("Player") || "/player2.png"}/>
        )
    }

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "ArrowLeft") {
                setPlayerPo(prev => ({ ...prev, x: Math.max(0, prev.x - settings.moveSpeed) }));
            } else if (event.key === "ArrowRight") {
                setPlayerPo(prev => ({ ...prev, x: Math.min(95, prev.x + settings.moveSpeed) }));
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (!isJumping) {
                    setIsJumping(true);
                    setPlayerPo(prev => ({ ...prev, y: prev.y + settings.jumpHeight }));
                    setTimeout(() => {
                        const newY = Math.max(0, PlayerPo.y - settings.jumpHeight);
                        const collidingBars = PosBarr.filter(e => {
                            const barBottom = 100 - e.x - 4;
                            const barLeft = 100 - e.y - 20;
                            const barRight = 100 - e.y;
                            return barBottom < PlayerPo.y && barBottom >= newY && PlayerPo.x >= barLeft && PlayerPo.x <= barRight;
                        });
                        if (collidingBars.length > 0) {
                            const highestBar = Math.max(...collidingBars.map(e => 100 - e.x - 4));
                            setPlayerPo(prev => ({ ...prev, y: highestBar + 10 }));
                        } else {
                            setPlayerPo(prev => ({ ...prev, y: newY }));
                        }
                        const underBar = PosBarr.find(e => {
                        const barTop = 100 - e.x;
                        const barLeft = 100 - e.y - 20;
                        const barRight = 100 - e.y;
                        return (
                            PlayerPo.y <= barTop + 20 &&
                            PlayerPo.y >= barTop - 10 &&
                            PlayerPo.x >= barLeft &&
                            PlayerPo.x <= barRight
                        );
                        });

                        if (underBar) {
                        const barTop = 100 - underBar.x;
                        setPlayerPo(prev => ({ ...prev, y: barTop -4 }));
                        }

                        setIsJumping(false);
                    }, 500);
                }
            } else if (event.key === " ") {
                event.preventDefault();
                // Shoot bullet up
                const newBullet = {
                    x: PlayerPo.x + 5,
                    y: PlayerPo.y + 15,
                    direction: 'up',
                    id: Date.now()
                };
                setBullets(prev => [...prev, newBullet]);
            } else if (event.key === "q" || event.key === "Q") {
                event.preventDefault();
                // Shoot bullet left
                const newBullet = {
                    x: PlayerPo.x - 2,
                    y: PlayerPo.y + 7.5,
                    direction: 'left',
                    id: Date.now()
                };
                setBullets(prev => [...prev, newBullet]);
            } else if (event.key === "e" || event.key === "E") {
                event.preventDefault();
                // Shoot bullet right
                const newBullet = {
                    x: PlayerPo.x + 12,
                    y: PlayerPo.y + 7.5,
                    direction: 'right',
                    id: Date.now()
                };
                setBullets(prev => [...prev, newBullet]);
            }
        };
        
        // if (PosBarr.filter(e=>e.y==PlayerPo.y && e.X+20 >= PlayerPo.x && e.x <=PlayerPo.x  )) {
        //     // PlayerPo.y = PlayerPo.y
        //     alert('fjkk')
        // }
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isJumping, settings, PosBarr, PlayerPo.y]);
    const resetGame = () => {
        setGameState('playing')
        setPlayerPo({x: 50, y: 0})
        setBullets([])
        setEnemyBullets([])
        // Reinitialize enemies
        const enemyList = []
        for (let i = 0; i < 3; i++) {
            const x = Math.floor(Math.random() * 80) + 10
            const y = Math.floor(Math.random() * 80) + 10
            let strength = 1
            if (Nev === 'Medium') strength = 2
            else if (Nev === 'Hard') strength = 3
            enemyList.push({x, y, strength, id: i})
        }
        setEnemies(enemyList)
    }

    const view = ()=>{
        if (TypeGame == "Fighting") {
            if (gameState === 'playing') {
                return (
                    <div className="game-area">
                        {ShowBarr()}
                        {ShowEnemies()}
                        {ShowBullets()}
                        {ShowEnemyBullets()}
                        {Player()}
                    </div>
                )
            } else if (gameState === 'won') {
                return (
                    <div className="game-over">
                        <h2>🎉 You Win! 🎉</h2>
                        <p>You defeated all enemies!</p>
                        <button onClick={resetGame}>Play Again</button>
                        <button onClick={() => window.history.back()}>Exit</button>
                    </div>
                )
            } else if (gameState === 'lost') {
                return (
                    <div className="game-over">
                        <h2>💀 Game Over 💀</h2>
                        <p>You were hit by enemy fire!</p>
                        <button onClick={resetGame}>Play Again</button>
                        <button onClick={() => window.history.back()}>Exit</button>
                    </div>
                )
            }
        }
    }
  return (
        view()
  )
}

export default WordGame