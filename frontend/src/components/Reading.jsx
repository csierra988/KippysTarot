import { useState, useRef, useCallback, useEffect } from 'react';
import { threeRandomCards } from '../utils/Helpers';
import { saveReading } from '../api';
import TarotCard from './TarotCard';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';
import TextInput from './ui/TextInput';

function Reading() {
    const { user, isLoading } = useAuth();

    const [cards, setCards] = useState([]);
    const [cardValue, setCardValue] = useState(0);
    const [title, setTitle] = useState('');
    const dialogRef = useRef(null);

    const drawThreeCards = useCallback(() => {
        const threeCards = threeRandomCards();
        setCards(threeCards);
        //changing card value so that the cards get updated and rerender starting on back image
        setCardValue(prev => prev + 1);
    }, []);

    useEffect(() => {
        drawThreeCards();
    }, [drawThreeCards]);

    //saves a reading with title if a user is logged in
    const savingReading = async (event) => {
        event.preventDefault();

        if (title) {
            try {
                //save the reading to the database with uid, title, and card ids
                await saveReading(user.uid, title, cards[0].number, cards[1].number, cards[2].number, cards[0].reversed, cards[1].reversed, cards[2].reversed);
            } catch (err) {
                console.error('error with saving reading: ', err);
            }
        }

        setTitle(""); //resetting the title
        dialogRef.current?.close();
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
                        <form onSubmit={savingReading}>
                            <TextInput type="text" placeholder="title" value={title} onChange={changeTitle} variant="accent" />
                            <Button type="submit" className="text-[1em] h-[55px] w-[200px] ml-[20px]">
                                Save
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

            {/* ReadingBlock */}
            <div className="flex flex-col items-center gap-[45px] p-[40px]">
                {/* Content */}
                <div className="flex w-full gap-[20px] mt-[60px] [@media(max-width:888px)]:flex-col [@media(max-width:888px)]:items-center">
                    {/* KippyBlock */}
                    <div className="flex flex-1 justify-center bg-black h-[550px] max-h-[550px] [@media(max-width:888px)]:order-[-1] [@media(max-width:888px)]:w-[550px] [@media(max-width:888px)]:h-[200px] [@media(max-width:888px)]:pt-[40px] [@media(max-width:888px)]:pb-[40px]">
                        <p>meow its me kippy</p>
                    </div>

                    {/* CardContainer */}
                    <div className="flex flex-2 flex-col items-center justify-center gap-[50px] p-[10px]">
                        {/* Text */}
                        <div className="text-center items-center bg-panel rounded-panel w-[550px] h-[60px] p-[10px] text-black font-[420]">
                            <p>my third eye has opened to reveal your reading...meow</p>
                        </div>
                        {/* Row */}
                        <div className="flex gap-[32px] justify-center flex-wrap">
                            {cards.map((card) =>
                                <TarotCard key={`${cardValue} - ${card.number}`} cardData={card} />
                            )}
                        </div>
                        {/* ButtonBlock */}
                        <div className="flex relative justify-center my-[20px] mx-auto">
                            <div className="p-[10px]">
                                <div>
                                    <Button onClick={drawThreeCards} className="text-[1em] h-[55px] w-[200px] ml-[20px]">Draw Again</Button>
                                    <Button onClick={() => dialogRef.current?.showModal()} className="text-[1em] h-[55px] w-[200px] ml-[20px]">Save Reading</Button>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Reading;
