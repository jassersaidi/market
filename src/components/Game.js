import React from 'react';

const Game = ({ game, onPurchase }) => {
    return ( <
        div className = "game" >
        <
        img src = { game.image }
        alt = { game.title }
        /> <
        h3 > { game.title } < /h3> <
        p > { game.price } < /p> {
            onPurchase && ( <
                button onClick = {
                    () => onPurchase(game) } > Buy < /button>
            )
        } <
        /div>
    );
};

export default Game;