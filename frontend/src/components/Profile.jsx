// Handles authentication before mounting the editable profile form.
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Button from './ui/Button';
import ProfileForm from './ProfileForm';

function Profile() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const loginPage = async (event) => {
        event.preventDefault();
        navigate('/Login');
    }

    if (isLoading) {
        // Wrapper
        return (<div className="flex flex-col justify-center items-center min-h-screen w-screen">
            <p>Loading...</p>
        </div>);
    }

    if (!user) {
        return (<div className="flex flex-col justify-center items-center min-h-screen w-screen">
            {/* ProfileText */}
            <div className="flex w-[600px] h-[60px]  mt-[20px] mx-auto mb-[40px] justify-center items-center text-center text-black bg-panel shadow-surface p-[10px] font-[420] rounded-panel">
                <p>To view your profile, you must be logged in!</p>
            </div>
            {/* LoginButton */}
            <Button onClick={loginPage} className="mt-[10px]">Log in Here!</Button>
        </div>);
    }

    return <ProfileForm key={user.uid} user={user} />;
}

export default Profile;
