import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Profile = () => {
    const {user} = use(AuthContext)
    return (
        <div className='max-w-2xl mx-auto'>
            <h1>{user.email}</h1>
        </div>
    );
};

export default Profile;