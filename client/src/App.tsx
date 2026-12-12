import { useEffect, useState } from "react";
import axios from "axios"; 
//import users from "C:\Users\jorda\jpApplications\rune-journey\server\data\users.json"
import type { Rune } from "./types/Rune";
import type { User } from "./types/User";
import runes from './resources/runes.json';
import './App.css';
import goalRunes from "./resources/goalRunes.json";


function App() { 

    const [mode, setMode] = useState<String>("");
    const [users, setUsers] = useState<User[]>([]);
    const [runez, setRunes] = useState<Rune[]>([]);
    const [userRunes, setUserRunes] = useState<Record<number, number>>({});
    //const [goalRuneTotalValue, setGoalRunes]
    const [runeTargetProgression, setRuneTargetProgression] = useState<number>(0);
    const [target, setTarget] = useState<Record<number, number>>(goalRunes);  

    useEffect(() => {
        //You don't need to parse axios responses
        axios.get("http://localhost:5000/api/users")
        .then(response => {
            console.log(Array.isArray(response.data));
            console.log(response.data);
            //let json = JSON.parse(response.data);
            let jsan = response.data;
            console.log(jsan);
            setUsers(jsan); 
        }); 
    },[]); 

    useEffect(() => {
        setRunes(runes);
        let initialCounts = runes.reduce((acc, rune) => {
            acc[rune.id] = 0;
            return acc; }, {} as Record<number, number>
        );
        setUserRunes(initialCounts);
    },[])

    //Helpers


    /**
     * TODO: remove addition of progress by runes higher than any target runes
     * 
     * @param userRunes 
     * @param target 
     * @returns 
     */
    const calculateProgress = (
    userRunes: Record<number, number>,
    target: Record<number, number>
): number => {

    const BASE_RUNE = 20; // Lem

    let collected = 0;
    let required = 0;

    // Total value required
    for (const runeId in target) {
        const id = Number(runeId);

        if (id < BASE_RUNE) continue;

        const needed = target[id] ?? 0;

        required += needed * Math.pow(2, id - BASE_RUNE);
    }

    // Total value owned
    for (const runeId in userRunes) {
        const id = Number(runeId);

        if (id < BASE_RUNE) continue;

        const owned = userRunes[id] ?? 0;

        collected += owned * Math.pow(2, id - BASE_RUNE);
    }

    console.log({
        collected,
        required
    });

    return required === 0
        ? 0
        : Math.min(
            100,
            Number(((collected / required) * 100).toFixed(3))
        );
};

    // const updateUserRunes = (runeId: number) => {
    //     console.log(runeId);
    //     const updated = { ...userRunes };
    //     updated[runeId] = (updated[runeId] ?? 0) + 1;
    //     setUserRunes(updated);

    //     let progress = calculateProgress(updated, target);        
    //     setRuneTargetProgression(progress);
    //     // console.log(progress)
    //     // console.log("userRunes", userRunes);
    //     // console.log("updated", updated);
    //     // console.log("target", target);
    // }

    //const computeTotalValue = () => {
    //}

    //Components

    const RuneButtons = () => {
        return (
            runez.map((rune) => (
                <div key={rune.id} >
                    <button className="rune-button">{rune.name} {rune.id}</button>
                    <div className="change-count-buttons">
                        <button className="decrease-count-button" onClick={() => decreaseRuneCount(rune.id)}>-</button>
                        <p>{userRunes[rune.id] ?? 0}</p>
                        <button className="increase-count-button" onClick={() => increaseRuneCount(rune.id)}>+</button>
                    </div>
                </div>
            ))
        )
        
    }

    const decreaseRuneCount = (runeId: number) => {
        const updated = { ...userRunes };
        updated[runeId] = (updated[runeId] ?? 0) - 1;
        setUserRunes(updated);

        let progress = calculateProgress(updated, target) > 0 ?
            calculateProgress(updated, target)
            : 0;      
        setRuneTargetProgression(progress);
    };

    const increaseRuneCount = (runeId: number) => {
        console.log(runeId);
        const updated = { ...userRunes };
        updated[runeId] = (updated[runeId] ?? 0) + 1;
        setUserRunes(updated);

        let progress = calculateProgress(updated, target);        
        setRuneTargetProgression(progress);
    }

    const resetRunes = () => {
        setUserRunes({});

        const progress = calculateProgress({}, target);
        setRuneTargetProgression(progress);
    };
    
    return (    
        <div className="page">
            <br/>
            <div className="header-section">
                <h1 className="header">Goal Runes: Jah, Ber </h1>
            </div>
            <br/>
            <div>
                <p>{runeTargetProgression.toFixed(3)}%</p>
            </div>
            <br/>
            <div>
               
            </div>
            <h1>User Runes:</h1>
            <br/>
            <div className="scrollable-container">
                <div className="rune-grid">
                    <RuneButtons/>
                    <button className="reset-button" onClick={resetRunes}>
                        Reset Runes
                    </button>
                </div>
            </div>
        </div>
    );

} export default App;