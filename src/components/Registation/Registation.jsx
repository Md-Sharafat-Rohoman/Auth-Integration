// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
// import { auth } from '../firebase.init';
import { AuthContext } from '../../context/AuthContext';

const Registation = () => {
    const [errorMessage, setErrorMessage] = useState('');
    const [success, setSuccess] = useState('');

    const { creatUser } = use(AuthContext);
    const navigate = useNavigate();
    // console.log(userInfo)


    const handleRegister = e => {
        e.preventDefault();
        // const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        // console.log(name,email, password);

        // createUserWithEmailAndPassword(auth, email, password)
        // .then(result => {
        //     console.log(result.user)
        //     setSuccess('Account Successfully')
        // })
        // .catch(error =>{
        //     console.log(error)
        //     setErrorMessage(error.message)
        // })
        creatUser(email, password)
            .then(result => {
                console.log(result)
                setSuccess('Account Successfully')
                navigate('/')
            })
            .catch(error => {
                console.log(error)
                setErrorMessage(error.message)
            })


    }



    return (
        <div className="card bg-base-100 mx-auto mt-5 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-4xl font-bold">Registation now!</h1>
                <form onSubmit={handleRegister} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Registation</button>
                </form>
                <p>Already have an account ? Please <Link className='text-blue-600' to={'/login'}>Login</Link></p>
                <p>{errorMessage}</p>
                <p className='text-green-500'>{success}</p>
            </div>
        </div>
    );
};

export default Registation;