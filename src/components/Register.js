import React, { useState } from 'react';

const Register = ({ onRegister }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords don't match");
            return;
        }
        // In a real app, you'd have registration logic here
        if (username && password) {
            onRegister(username);
        }
    };

    return ( <
        >
        <
        h2 > Register < /h2> <
        form onSubmit = { handleSubmit } >
        <
        div >
        <
        label > Username: < /label> <
        input type = "text"
        value = { username }
        onChange = {
            (e) => setUsername(e.target.value) }
        /> <
        /div> <
        div >
        <
        label > Password: < /label> <
        input type = "password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        /> <
        /div> <
        div >
        <
        label > Confirm Password: < /label> <
        input type = "password"
        value = { confirmPassword }
        onChange = {
            (e) => setConfirmPassword(e.target.value) }
        /> <
        /div> <
        button type = "submit" > Register < /button> <
        /form> <
        />
    );
};

export default Register;