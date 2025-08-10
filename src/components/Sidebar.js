import React from 'react';

const Sidebar = ({ setView }) => {
    return ( <
        div className = "sidebar" >
        <
        button onClick = {
            () => setView('store') } > Store < /button> <
        button onClick = {
            () => setView('profile') } > Profile < /button> <
        /div>
    );
};

export default Sidebar;