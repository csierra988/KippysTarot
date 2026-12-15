import { useState, useRef, useCallback } from 'react';
import { threeRandomCards } from '../utils/Helpers';
import { saveReading } from '../api';
import TarotCard from './TarotCard';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';
import TextInput from './ui/TextInput';
import { useLocation, useNavigate } from 'react-router-dom';
import { readingTypes } from '../../../shared/readings';

function Reading() {
    const { user } = useAuth();

    const [cards, setCards] = useState(() => threeRandomCards());
    const [cardValue, setCardValue] = useState(0);
    const [title, setTitle] = useState('');
    const [saveError, setSaveError] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const dialogRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();

    const requestedType = location.state?.readingType;

    //validate the reading type w fallback to general
    const readingType = typeof requestedType === 'string' && Object.hasOwn(readingTypes, requestedType) ? requestedType : 'general';
    const selectedReading = readingTypes[readingType];

    const intention = typeof location.state?.intention === 'string' ? location.state.intention.trim() : '';

    const drawThreeCards = useCallback(() => {
        setCards(threeRandomCards());
        //changing card value so that the cards get updated and rerender starting on back image
        setCardValue(prev => prev + 1);
    }, []);

    //easy way to go back home to choose a new reading
    const startNewReading = () => {
        navigate('/');
    };

    //saves a reading with title if a user is logged in
    const savingReading = async (event) => {
        event.preventDefault();

        if (isSaving) return;
        setSaveError('');
        if (!user || !title.trim()) {
            setSaveError(user ? 'Enter a title for this reading.' : 'Please log in to save a reading.');
            return;
        }
        setIsSaving(true);
        try {
            await saveReading(user.uid, title.trim(), cards[0].number, cards[1].number, cards[2].number, cards[0].reversed, cards[1].reversed, cards[2].reversed);
            setTitle('');
            dialogRef.current?.close();
        } catch (err) {
            console.error('error with saving reading: ', err);
            setSaveError('Unable to save your reading. Your title is preserved; please try again.');
        } finally {
            setIsSaving(false);
        }
    }

    const changeTitle = (event) => {
        setTitle(event.target.value);
    }

    return (
        <>
            {/* SavePrompt */}
            <dialog ref={dialogRef} className="text-black bg-white outline-none border-2 border-solid border-transparent rounded-panel text-center p-[30px] fixed w-[440px] max-w-[calc(100vw-2rem)] m-0 top-[50%] left-[50%] translate-[-50%] backdrop:bg-[rgba(0,0,0,0.2)]">
                {user ? (
                    <div>
                        Enter the title for your reading.
                        {saveError && <p role="alert" className="text-error">{saveError}</p>}
                        <form onSubmit={savingReading}>
                            <TextInput type="text" placeholder="title" value={title} onChange={changeTitle} variant="accent" />
                            <Button disabled={isSaving} type="submit" className="text-[1em] h-[55px] w-[200px] ml-[20px]">
                                {isSaving ? 'Saving...' : 'Save'}
                            </Button>
                        </form>
                    </div>
                ) : (
                    <div>
                        <p> Log in to save a reading.</p>
                        <Button onClick={() => dialogRef.current?.close()} className="text-[1em] h-[55px] w-[200px] ml-[20px]">ok</Button>
                    </div>
                )
                }
            </dialog>

            <main className="box-border mx-auto flex w-full max-w-[1320px] flex-col items-center gap-[30px] px-[20px] pt-[90px] pb-[40px] text-black sm:px-[40px] min-[1100px]:flex-row min-[1100px]:gap-[40px]">
                {/* Kippy artwork placeholder */}
                <div className="flex h-[200px] w-full max-w-[600px] justify-center bg-black text-white min-[1100px]:h-[550px] min-[1100px]:flex-1">
                    <p>meow its me kippy</p>
                </div>

                <div className="flex w-full max-w-[820px] flex-col items-center gap-[30px] min-[1100px]:w-[72%]">
                    <div className="box-border w-full max-w-[600px] rounded-panel bg-panel p-[20px] text-center [overflow-wrap:anywhere]">
                        <h1 className="m-0 text-[30px] font-medium">
                            {selectedReading.name} Reading
                        </h1>
                        {intention && (
                            <p className="mb-0 mt-[12px] leading-relaxed">
                                <span className="font-medium">Your intention:</span> {intention}
                            </p>
                        )}
                        <p className="mb-0 mt-[12px] leading-relaxed">
                            my third eye has opened to reveal your reading...meow
                        </p>
                    </div>

                    {/* Share label heights across the spread so all three cards line up. */}
                    <div className="grid w-full max-w-[260px] grid-cols-1 gap-x-[20px] gap-y-[54px] md:max-w-full md:grid-cols-3">
                        {cards.map((card, index) => {
                            const position = selectedReading.positions[index];

                            return (
                                <section
                                    key={`${cardValue}-${card.number}`}
                                    className="row-span-2 grid min-w-0 grid-cols-1 grid-rows-subgrid justify-items-center"
                                >
                                    <div className="box-border w-full rounded-panel bg-panel p-[16px] text-center shadow-surface">
                                        <h2 className="m-0 text-[20px] font-medium">{position.label}</h2>
                                        <p className="mb-0 mt-[8px] text-[16px] leading-snug">
                                            {position.explanation}
                                        </p>
                                    </div>
                                    <TarotCard cardData={card} />
                                </section>
                            );
                        })}
                    </div>

                    <div className="flex w-full flex-wrap justify-center gap-[20px]">
                        <Button onClick={drawThreeCards} className="min-h-[55px] w-[200px] max-w-full">
                            Draw Again
                        </Button>
                        <Button
                            onClick={() => {
                                setSaveError('');
                                dialogRef.current?.showModal();
                            }}
                            className="min-h-[55px] w-[200px] max-w-full"
                        >
                            Save Reading
                        </Button>
                        <Button onClick={startNewReading} className="min-h-[55px] w-[200px] max-w-full">
                            New Reading
                        </Button>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Reading;
