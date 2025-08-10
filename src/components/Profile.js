import React from 'react';
import Game from './Game';

const Profile = ({ user, purchasedGames }) => {
        return ( <
            div className = "profile" >
            <
            h2 > { user }
            's Profile</h2> <
            h3 > Purchased Games < /h3> <
            div className = "game-list" > {
                purchasedGames.length > 0 ? (
                    purchasedGames.map((game) => < Game key = { game.id }
                        game = { game }
                        />)
                    ): ( <
                        p > No games purchased yet. < /p>
                    )
                } <
                /div> <
                /div>
            );
        };

        export default Profile;