import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateProfile, EmailAuthProvider, reauthenticateWithCredential, verifyBeforeUpdateEmail } from 'firebase/auth';
import { updateUser, deleteUserProfile, logout } from '../api';
import Button from './ui/Button';
import TextInput from './ui/TextInput';

export default function ProfileForm({ user }) {
    const [name, setName] = useState(user.displayName ?? '');
    const [email, setEmail] = useState(user.email ?? '');
    const [password, setPassword] = useState('');
    const [saveError, setSaveError] = useState('');
    const [deleteError, setDeleteError] = useState('');
    const [isPending, setIsPending] = useState(false);
    const dialogRef = useRef(null);
    const dialogConfirmation = useRef(null);
    const dialogDeletion = useRef(null);
    const navigate = useNavigate();

    const changeName = async (event) => {
        setName(event.target.value);
    }

    const changeEmail = async (event) => {
        setEmail(event.target.value);
    }

    const changePassword = async (event) => {
        setPassword(event.target.value);
    }

    const saveChanges = async (event) => {
        event.preventDefault();
        if (isPending) return;
        setIsPending(true);
        setSaveError('');
        try {
            const credential = EmailAuthProvider.credential(user.email, password);
            await reauthenticateWithCredential(user, credential);
            //firebase updates
            await updateProfile(user, { displayName: name });
            if (email != user.email) {
                await verifyBeforeUpdateEmail(user, email);
                alert('verify the link sent to your new email to proceed. (check spam folder!)');
            }

            //db updates
            await updateUser(user.uid, name);
            setPassword('');
            dialogRef.current?.close();

        } catch (err) {
            console.error('error updating profile: ', err);
            setSaveError('Unable to save all changes. Check your password and try again.');
        } finally {
            setIsPending(false);
        }
    }

    const deleteProfile = async (event) => {
        event.preventDefault();
        if (isPending) return;
        setIsPending(true);
        setDeleteError('');
        try {
            const credential = EmailAuthProvider.credential(user.email, password);
            await reauthenticateWithCredential(user, credential);

            await deleteUserProfile(user, user.uid);

            await logout();
            dialogDeletion.current?.close();
            dialogConfirmation.current?.close();
            navigate('/');
        } catch (err) {
            console.error('error deleting profile: ', err);
            setDeleteError('Unable to complete account deletion. Check your password and try again.');
        } finally {
            setIsPending(false);
        }

    }

    return (
        <>
            <dialog className="text-black bg-white outline-none border-2 border-solid border-transparent rounded-panel text-center p-[30px] w-[440px]" ref={dialogRef}>
                <p>Please enter in your password to proceed with the changes.</p>
                {saveError && <p role="alert" className="text-error">{saveError}</p>}
                <form onSubmit={saveChanges}>
                    <TextInput type='password' placeholder='password' value={password} onChange={changePassword} />
                    {/* ButtonBlock */}
                    <div className="mt-[8px] flex justify-center gap-[15px]">
                        <Button className="mt-[10px]" type="submit" disabled={isPending}>
                            Save
                        </Button>
                        <Button className="mt-[10px]" onClick={() => dialogRef.current?.close()}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </dialog>

            <dialog className="text-black bg-white outline-none border-2 border-solid border-transparent rounded-panel text-center p-[30px] w-[440px]" ref={dialogConfirmation}>
                <p>Are you sure you want to delete your account?</p>
                {/* ButtonBlock */}
                <div className="mt-[8px] flex justify-center gap-[15px]">
                    <Button className="mt-[10px]" onClick={() => dialogDeletion.current?.showModal()}>
                        Yes
                    </Button>
                    <Button className="mt-[10px]" onClick={() => dialogConfirmation.current?.close()}>
                        Cancel
                    </Button>
                </div>
            </dialog>

            <dialog className="text-black bg-white outline-none border-2 border-solid border-transparent rounded-panel text-center p-[30px] w-[440px]" ref={dialogDeletion}>
                <p>Please enter your password to proceed with deletion.</p>
                {deleteError && <p role="alert" className="text-error">{deleteError}</p>}
                <form onSubmit={deleteProfile}>
                    <TextInput type='password' placeholder='password' value={password} onChange={changePassword} />
                    {/* ButtonBlock */}
                    <div className="mt-[8px] flex justify-center gap-[15px]">
                        <Button className="mt-[10px] transition-[background,color] duration-200 ease-[ease] hover:border-danger-border hover:text-white hover:bg-error focus:border-error" type='submit' disabled={isPending}>
                            Delete account
                        </Button>
                        <Button className="mt-[10px]" onClick={() => {
                            dialogDeletion.current?.close();
                            dialogConfirmation.current?.close();
                        }}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </dialog>

            <form className="flex flex-col justify-center items-center min-h-screen w-screen">
                {/* ProfileText */}
                <div className="flex w-[600px] h-[60px]  mt-[20px] mx-auto mb-[40px] justify-center items-center text-center text-black bg-panel shadow-surface p-[10px] font-[420] rounded-panel">
                    <p>Meow! This is your profile! Change your name and email here if you wish.</p>
                </div>

                <div>
                    <p className="text-black">Your name: </p>
                    <TextInput value={name} placeholder={"Your name"} onChange={changeName} />

                    <p className="text-black">Your email: </p>
                    <TextInput value={email} placeholder={"Your email"} onChange={changeEmail} />

                </div>

                <Button className="mt-[10px]" onClick={(event) => {
                    event.preventDefault();
                    setSaveError('');
                    dialogRef.current?.showModal();
                }}>Save changes</Button>
                {/* DeleteButton */}
                <Button className="mt-[10px] transition-[background,color] duration-200 ease-[ease] hover:border-danger-border hover:text-white hover:bg-error focus:border-error" onClick={(event) => {
                    event.preventDefault();
                    setDeleteError('');
                    dialogConfirmation.current?.showModal();
                }}>Delete account</Button>

            </form>
        </>
    );
}

