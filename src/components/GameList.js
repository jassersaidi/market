import React from 'react';
import Game from './Game';

const GameList = ({ games, onPurchase }) => {
    return ( <
        div className = "game-list" > {
            games.map((game) => ( <
                Game key = { game.id }
                game = { game }
                onPurchase = { onPurchase }
                />
            ))
        } <
        /div>
    );
};

export default GameList;