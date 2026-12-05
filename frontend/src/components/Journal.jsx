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

// const Wrapper = styled.div`
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
//     align-items: center;
//     min-height: 100vh;
//     width: 100%;
//     overflow-x: hidden;
// `;

// const Content = styled.div`
//     display: flex;
//     width: 100%;
//     justify-content: center;
//     align-items: flex-start;
//     gap: 20px;

//     @media (max-width: 1250px) {
//         flex-direction: column;
//         align-items: center;
//     }
// `;

// const EntryBlock = styled.div`
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     flex: 1; 
//     padding-right: 40px; 
//     min-width: 0; 

//    @media (max-width: 1250px) {
//     width: 100%;
//     flex: none;
//     padding: 0 20px;
//   }
// `;

// const JournalTextArea = styled.textarea`
//     display: flex;
//     width: 100%;
//     max-width: 400px; 
//     height: 360px;
//     padding: 15px;
//     font-size: 16px;
//     outline: none;
//     border: 2px solid transparent;
//     border-radius: 8px;
//     box-sizing: border-box; 
//     margin: 20px 0;
//     box-shadow: 0 8px 24px hsla(0, 0%, 0%, .15);
//     font-family: "Pixelify Sans", sans-serif;
//     background-color: white;
//     color: black;

//     &&::placeholder {
//         font-family: "Pixelify Sans", sans-serif;
//     }

//     &:focus {
//         border: 2px solid rgba(104, 20, 138, 0.66); 
//         outline: none; 
//     }
// `;

// const Cards = styled.div`
//     flex: 1;
//     display: flex;
//     gap: 20px;
//     margin: 40px;
//     min-height: 280px;

//     @media (max-width: 1250px) {
//         order: -1;
//     }
// `;

// const Title = styled.div`
//     justify-content: center;
//     text-align: center;
//     margin: 24px;
//     margin-top: 60px;
//     font-weight: 500;
//     font-size: 30px;
//     color: black;

//     align-items: center;
//     background-color: white;
//     background-color: rgba(255, 255, 255, 0.65);
//     border-radius: 12px;
//     padding: 20px;
//     width:600px;

//     text-shadow: 
//     -1px -1px 0 #ffffffff,  
//      1px -1px 0 #ffffffff,
//     -1px  1px 0 #ffffffff,
//      1px  1px 0 #ffffffff;

//      @media (max-width: 1250px) {
//         margin-top: 100px;
//   }
// `;

// const BackButtonText = styled.span`
//     font-size: 16px;
//     @media (max-width: 888px) {
//         display: none;
//     }
// `;

// const SaveButton = styled.div`
//     padding: 10px;
//  `;

// const Button = styled.button`
//     font-size: 1em;
//     outline: none;
//     border: 2px solid transparent;
//     width: 150px;
//     margin-left: 20px;
//     box-shadow: 0 8px 24px hsla(0, 0%, 0%, .15);
//     color: black;
//     background-color: white;
    
//     &:hover {
//         border: 2px solid rgba(104, 20, 138, 0.66); 
//         color: rgba(104, 20, 138, 0.66);
//     }

//     &:focus {
//         border: 2px solid rgba(104, 20, 138, 0.66); 
//         outline: none; 
//     }
// `;

// const ButtonUnauth = styled.button`
//     align-self: center;
//     box-shadow: 0 8px 24px hsla(0, 0%, 0%, .15);

//     &:hover {
//         outline: none;
//         border: none;
//         color: rgba(104, 20, 138, 0.66);
//     }
// `;

function Journal() {
    const { user, isLoading } = useAuth();

    const { readingId } = useParams();
    const [title, setTitle] = useState("");
    const [reading, setReading] = useState(null);
    const [cards, setCards] = useState([]);
    const [entry, setEntry] = useState('');
    const [error, setError] = useState(false);

    const navigate = useNavigate();


    useEffect(() => {
        const fetchReading = async () => {
            if (user) {
                try {
                    //send in the readingId AND the uid, so a user can only access their readings
                    const response = await getReading(user.uid, readingId);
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
                        {...card1, reversed: response.rev1}, 
                        {...card2, reversed: response.rev2}, 
                        {...card3, reversed: response.rev3},
                    ]);


                } catch (err) {
                    console.error('error getting reading: ', err);
                    setError(true);
                }
            }
        };

        fetchReading();

    }, [readingId, user]);

    const backButton = () => {
        navigate('/History');
    }

    const loginButton = () => {
        navigate('/Login');
    }

    const savingEntry = async () => {
        //retrieving the journal entry text
        try {
             await saveEntry(entry, readingId);
             console.log('successfully saved text entry');
        } catch (err) {
            console.error("error with saving entry: ", err);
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
                        value ={entry}
                        onChange ={(e) => setEntry(e.target.value)}
                        placeholder={
                            cards.length === 3
                                ? `This is your tarot journal. Use this to write out your thoughts. For example: How does ${cards[0].name}, ${cards[1].name}, and ${cards[2].name} apply to you and your situation?`
                                : "Loading reading entry..."
                        }
                        className="flex w-full max-w-[400px] h-[360px] p-[15px] text-[16px] outline-none border-2 border-solid border-transparent rounded-control box-border my-[20px] mx-0 shadow-surface font-pixel bg-white text-black placeholder:font-pixel focus:border-accent focus:outline-none"
                    />
                    <div className="p-[10px]">
                        <Button onClick={savingEntry} className="text-[1em] w-[150px] ml-[20px]">Save Entry</Button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Journal;