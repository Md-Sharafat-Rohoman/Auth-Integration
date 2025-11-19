import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../components/firebase.init';
import { GoogleAuthProvider } from 'firebase/auth/web-extension';


const provider  = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user,setUser] = useState(null);
    const[loading, setLoading]= useState(true);

    const creatUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email,password) =>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleSignIn = () =>{
        setLoading(true)
        return signInWithPopup(auth, provider)
    }

    const signOutUser = () =>{
        // setLoading(true)
        return signOut(auth)
    }

    // onAuthStateChanged(auth, (currentUser)=>{
    //     if(currentUser){
    //         console.log('has current user',currentUser)
    //     }
    //     else{
    //         console.log('current user', currentUser)
    //     }
    // })

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth, currentUser=>{
            console.log('saru rohoman',currentUser)
            setUser(currentUser)
            setLoading(false)
        })
        return(()=>{
            unSubscribe();
        })
    },[])



    const userInfo = {
        user,
        loading,
        creatUser,
        signInUser,
        googleSignIn,
        signOutUser
    }


    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;