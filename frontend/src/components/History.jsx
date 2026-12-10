//history page - contains a list of a user saved readings
import { useState, useEffect, useRef } from 'react';
import { getReadings, deleteReading } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthWithUid } from '../hooks/useAuth';
import { FaTrashCan } from "react-icons/fa6";
import Button from './ui/Button';

function History() {

    const { user, uid, isLoading } = useAuthWithUid();

    const navigate = useNavigate();
    if (isLoading) return <div className="min-h-screen flex items-center justify-center" role="status">Loading...</div>;
    if (!user) return (
        <div className="flex flex-col justify-center items-center min-h-screen w-screen">
            <div className="flex w-[600px] h-[60px] mt-[20px] mx-auto mb-[40px] justify-center items-center text-center text-black bg-panel shadow-surface p-[10px] font-[420] rounded-panel">
                <p>Log in to view your past saved readings.</p>
            </div>
            <Button onClick={() => navigate('/Login')}>Log in Here!</Button>
        </div>
    );
    return <HistoryReadings key={uid} uid={uid} />;
}

function HistoryReadings({ uid }) {
    const [readings, setReadings] = useState(null);
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);
    const [readingId, setReadingId] = useState(null);
    const dialogRef = useRef(null);

    useEffect(() => {
        let cancelled = false;
        const fetchReadings = async () => {
            try {
                const response = await getReadings(uid);
                if (!Array.isArray(response)) throw new Error('Invalid readings response');
                if (!cancelled) setReadings(response);
            } catch (err) {
                console.error('error getting readings:', err);
                if (!cancelled) setError('Unable to load your readings. Please try again.');
            }
        };
        fetchReadings();
        return () => { cancelled = true; };
    }, [uid, attempt]);

    if (error) return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <p role="alert" className="text-error">{error}</p>
            <Button onClick={() => { setError(''); setReadings(null); setAttempt(value => value + 1); }}>Try again</Button>
        </div>
    );
    if (readings === null) return <div className="min-h-screen flex items-center justify-center" role="status">Loading readings...</div>;

    const deletingReading = async (readingId) => {
        //delete the reading
        try {
            await deleteReading(readingId);

            setReadings(readings.filter(r => r.id !== readingId));

        } catch (err) {
            console.error('error with deleting reading: ', err);
        }
        setReadingId(null);
        dialogRef.current?.close();
    }

    return (
        <>
            <div className="flex flex-col items-center min-h-screen w-screen pt-[80px]">
                <div className="flex w-screen flex-col">

                    <dialog ref={dialogRef} className="text-black bg-white outline-none border-2 border-solid border-transparent rounded-panel text-center p-[30px] w-[440px]">
                        Are you sure you want to delete this reading?
                        <div className="mt-[8px]">
                            <Button onClick={(event) => deletingReading(readingId, event)} className="text-[1em] ml-[20px]">
                                Confirm
                            </Button>
                            <Button onClick={() => {
                                setReadingId(null);
                                dialogRef.current?.close();
                            }} className="text-[1em] ml-[20px]">
                                Cancel
                            </Button>
                        </div>
                    </dialog>

                    <div className="flex w-[600px] h-[60px] mt-[20px] mx-auto mb-[40px] justify-center items-center text-center text-black bg-panel shadow-surface p-[10px] font-[420] rounded-panel">
                        {readings.length === 0 ? 'You have no saved readings yet.' : 'Click to view any of your past saved readings.'}
                    </div>

                    <div className="w-[80%] max-w-[800px] max-h-[60vh] overflow-y-scroll my-0 mx-auto py-[50px] px-[60px] [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar]:h-[50px] [&::-webkit-scrollbar-thumb]:bg-scrollbar [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-track]:bg-white/20">
                        {/* Reading wrappers */}
                        {readings.map((reading) => (
                            <div key={reading.id} className="group/reading relative mb-[20px] transition-all duration-[250ms] ease-[ease] hover:scale-[1.02] hover:text-accent">

                                <Link to={`/Journal/${reading.id}`} className="text-black bg-transparent transition-colors duration-200 ease-[ease] group-hover/reading:text-accent">
                                    <div key={reading.id} className="bg-card-surface shadow-[0_4px_20px_rgba(0,0,0,0.15)] rounded-panel p-[16px] mb-[30px] text-left font-[420] group-hover/reading:blur-none group-hover/reading:scale-[1.02] group-hover/reading:shadow-[0_15px_60px_-10px_rgba(147,51,234,0.3),0_20px_100px_-15px_rgba(236,72,153,0.2),0_10px_40px_-10px_rgba(0,0,0,0.15)]">
                                        <p>{reading.title}</p>
                                        <p>{new Date(reading.date).toLocaleDateString()}</p>
                                    </div>
                                </Link>

                                <div onClick={() => {
                                    setReadingId(reading.id);
                                    dialogRef.current?.showModal();
                                }} className="absolute top-1/2 right-[40px] -translate-y-1/2 cursor-pointer text-black z-10 p-[8px] transition-colors duration-200 ease-[ease] hover:text-error group-hover/reading:text-accent group-hover/reading:hover:text-error">
                                    <FaTrashCan />
                                </div>
                            </div>

                        ))}

                    </div>
                </div>
            </div>
        </>
    );
}

export default History;
