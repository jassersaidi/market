import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import GameList from './components/GameList';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';

const games = [
    { id: 1, title: 'Game 1', price: '$59.99', image: 'https://via.placeholder.com/150' },
    { id: 2, title: 'Game 2', price: '$49.99', image: 'https://via.placeholder.com/150' },
    { id: 3, title: 'Game 3', price: '$39.99', image: 'https://via.placeholder.com/150' },
];

function App() {
    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(true);
    const [view, setView] = useState('store');
    const [purchasedGames, setPurchasedGames] = useState([]);

    const handleLogin = (username) => {
        setUser(username);
    };

    const handleRegister = (username) => {
        setUser(username);
    };

    const handlePurchase = (game) => {
        setPurchasedGames([...purchasedGames, game]);
        alert(`${game.title} purchased!`);
    };

    return ( <
        div className = "App" >
        <
        Header / > {
            user ? ( <
                div className = "app-container" >
                <
                Sidebar setView = { setView }
                /> <
                div className = "main-content" > {
                    view === 'store' ? ( <
                        GameList games = { games }
                        onPurchase = { handlePurchase }
                        />
                    ) : ( <
                        Profile user = { user }
                        purchasedGames = { purchasedGames }
                        />
                    )
                } <
                /div> <
                /div>
            ) : ( <
                div className = "auth-container" > {
                    showLogin ? ( <
                        div className = "auth-form" >
                        <
                        Login onLogin = { handleLogin }
                        /> <
                        p className = "toggle-auth" > { `Don't have an account?` } { ' ' } <
                        button onClick = {
                            () => setShowLogin(false) } > Register < /button> <
                        /p> <
                        /div>
                    ) : ( <
                        div className = "auth-form" >
                        <
                        Register onRegister = { handleRegister }
                        /> <
                        p className = "toggle-auth" >
                        Already have an account ? { ' ' } <
                        button onClick = {
                            () => setShowLogin(true) } > Login < /button> <
                        /p> <
                        /div>
                    )
                } <
                /div>
            )
        } <
        /div>
    );
}

export default App;