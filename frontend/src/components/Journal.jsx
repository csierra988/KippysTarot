//tarotjournal - individual saved reading 
//displays cards and text box
//use it to write and reflect on how the cards can apply to your situation
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getReading, saveEntry } from '../api';
import { TbArrowBackUp } from "react-icons/tb";
import TarotCard from './TarotCard';
import cardData from '../data/tarot-deck.json';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';

function Journal() {
    const { user, isLoading } = useAuth();

    const { readingId } = useParams();
    return <JournalEntry key={`${user?.uid ?? 'guest'}:${readingId}`} user={user} isLoading={isLoading} readingId={readingId} />;
}

function JournalEntry({ user, isLoading, readingId }) {
    const [title, setTitle] = useState("");
    const [reading, setReading] = useState(null);
    const [cards, setCards] = useState([]);
    const [entry, setEntry] = useState('');
    const [error, setError] = useState(false);
    const [saveStatus, setSaveStatus] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const navigate = useNavigate();


    useEffect(() => {
        let cancelled = false;
        const fetchReading = async () => {
            if (user) {
                try {
                    //send in the readingId AND the uid, so a user can only access their readings
                    const response = await getReading(user.uid, readingId);
                    if (cancelled) return;
                    if (!response) {
                        setError(true);
                        return;
                    }
                    setReading(response);
                    setEntry(response.journal_entry || '');
                    setTitle(response.title);

                    //getting the data for each tarot card
                    const card1 = cardData.find(card => card.number == response.card1);
                    const card2 = cardData.find(card => card.number == response.card2);
                    const card3 = cardData.find(card => card.number == response.card3);
                    setCards([
                        { ...card1, reversed: response.rev1 },
                        { ...card2, reversed: response.rev2 },
                        { ...card3, reversed: response.rev3 },
                    ]);


                } catch (err) {
                    console.error('error getting reading: ', err);
                    if (!cancelled) setError(true);
                }
            }
        };

        fetchReading();
        return () => { cancelled = true; };

    }, [readingId, user]);

    const backButton = () => {
        navigate('/History');
    }

    const loginButton = () => {
        navigate('/Login');
    }

    const savingEntry = async () => {
        if (isSaving) return;
        setIsSaving(true);
        setSaveStatus('saving');
        try {
            await saveEntry(entry, readingId);
            setSaveStatus('saved');
        } catch (err) {
            console.error("error with saving entry: ", err);
            setSaveStatus('error');
        } finally {
            setIsSaving(false);
        }
    }

    if (isLoading) {
        //waiting for authentication
        return (<div className="flex flex-col justify-center items-center min-h-screen w-full overflow-x-hidden">
            <p>loading reading...</p>
        </div>);
    }
    //not logged in 
    if (!user) {
        return (<div className="flex flex-col justify-center items-center min-h-screen w-full overflow-x-hidden">
            <p>you must be logged in to view this page</p>
            <button onClick={loginButton} className="self-center shadow-surface hover:outline-none hover:border-none hover:text-accent">
                <span className="text-[16px]"> log in here! </span>
            </button>
        </div>);
    }
    if (error) {
        //trying to access an unauthorized reading entry
        return (<div className="flex flex-col justify-center items-center min-h-screen w-full overflow-x-hidden">
            <p>unable to load reading.</p>
            <button onClick={backButton} className="self-center shadow-surface hover:outline-none hover:border-none hover:text-accent">
                <TbArrowBackUp size={20} />
                <span className="text-[16px] [@media(max-width:888px)]:hidden"> back to history </span>
            </button>
        </div>);
    }

    if (!reading || cards.length !== 3) {
        return (<div className="flex flex-col justify-center items-center min-h-screen w-full overflow-x-hidden">
            <p>Loading...</p>
        </div>);
    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen w-full overflow-x-hidden">
            <button onClick={backButton} className="h-[50px] relative top-[60px] left-[10px] mr-auto flex justify-center bg-panel shadow-surface hover:outline-none hover:border-none hover:text-accent [@media(max-width:888px)]:top-[76px]">
                <TbArrowBackUp size={20} />
                <span className="text-[16px] [@media(max-width:888px)]:hidden">history</span>
            </button>

            <div className="justify-center text-center m-[24px] mt-[60px] font-[500] text-[30px] text-black items-center bg-panel rounded-panel p-[20px] w-[600px] [text-shadow:-1px_-1px_0_#fff,1px_-1px_0_#fff,-1px_1px_0_#fff,1px_1px_0_#fff] [@media(max-width:1250px)]:mt-[100px]">{title}</div>

            <div className="flex w-full justify-center items-start gap-[20px] [@media(max-width:1250px)]:flex-col [@media(max-width:1250px)]:items-center">

                <div className="flex-1 flex gap-[20px] m-[40px] min-h-[280px] [@media(max-width:1250px)]:-order-1">
                    {cards.map((card, index) => (
                        <TarotCard key={index} cardData={card} />
                    ))}
                </div>

                <div className="flex flex-col items-center flex-1 pr-[40px] min-w-0 [@media(max-width:1250px)]:w-full [@media(max-width:1250px)]:flex-none [@media(max-width:1250px)]:py-0 [@media(max-width:1250px)]:px-[20px]">
                    <textarea
                        value={entry}
                        disabled={isSaving}
                        onChange={(e) => { setEntry(e.target.value); setSaveStatus(''); }}
                        placeholder={
                            cards.length === 3
                                ? `This is your tarot journal. Use this to write out your thoughts. For example: How does ${cards[0].name}, ${cards[1].name}, and ${cards[2].name} apply to you and your situation?`
                                : "Loading reading entry..."
                        }
                        className="flex w-full max-w-[400px] h-[360px] p-[15px] text-[16px] outline-none border-2 border-solid border-transparent rounded-control box-border my-[20px] mx-0 shadow-surface font-pixel bg-white text-black placeholder:font-pixel focus:border-accent focus:outline-none"
                    />
                    <div className="p-[10px]">
                        <Button disabled={isSaving} onClick={savingEntry} className="text-[1em] w-[150px] ml-[20px]">{isSaving ? 'Saving...' : 'Save Entry'}</Button>
                        {saveStatus === 'saved' && <p role="status" className="text-black">Journal entry saved.</p>}
                        {saveStatus === 'error' && <p role="alert" className="text-error">Unable to save your entry. Your text is preserved; please try again.</p>}
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Journal;