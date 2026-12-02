//The display for singular card
import { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import cardBackImage from '/images/card-images/back.jpg';

// const Wrapper = styled.div`
//     flex-shrink: 0;
//     width: 260px;
//     height: 410px;
// `;

// const BackCard = styled.div`
//     width: 200px;
//     height: 350px;
//     border: 1px solid black;
//     border-radius: 20px;
//     margin: 20px auto;
//     overflow: hidden;
// `;

//this is my commment
// const BackImage = styled.img`
//     width: 100%;
//     height: 100%;
//     object-fit: fill;
//     object-position: center;
// `;

// const FrontImage = styled.img`
//     width: 100%;
//     height: 100%;
//     object-fit: fill;
//     object-position: center;
// `;

//parent block for front/back of card
// const CardBlock = styled.div`
//     display: grid;
//     width: 220px;
//     height: 380px;
//     margin: 0;
// `;

// const FrontCard = styled.div`
//     display: inline-block;
//     padding: 16px;
//     border-radius: 25px;
//     transition: transform 1s ease;
//     &:hover {
//         //padding: 16px;
//         background: #3F5EFB;
//         background: radial-gradient(circle, rgba(63, 94, 251, 0.25) 0%, rgba(252, 70, 107, 0.25) 100%);
//         filter: blur(0px);
//         box-shadow: 
//             0 0 30px rgba(63, 94, 251, 0.4),
//             0 0 60px rgba(252, 70, 107, 0.3),
//             0 0 90px rgba(63, 94, 251, 0.2);
//         transform: scale(1.15);
//         transition: 1s all ease;
//     }
// `;

// const Card = styled.div`
//     width: 200px;
//     height: 350px;
//     border: 1px solid black;
//     border-radius: 20px;
//     margin: 20px auto;
//     overflow: hidden;
//     grid-area: 1 / 1 / 2 / 2;
//     box-shadow: 0 8px 24px hsla(0, 0%, 0%, .15);
// `;

// const CardData = styled.div`
//     width: 160px;
//     height: 90px;
//     margin-left: auto;
//     margin-right: auto;
//     margin-top: -10px;
//     grid-area: 1 / 1 / 2 / 2;
//     z-index: 2;
//     background-color: rgba(255, 255, 255, 0.70);
//     box-shadow: 0 8px 24px hsla(0, 0%, 0%, .15);
//     border-radius: 10px;
//     font-size: 14px;
//     font-weight: 500;
//     text-align: center;
//     display: inline-block;
    
//     color: black;

//     text-shadow: 
//     -1px -1px 0 #ffffffff,  
//      1px -1px 0 #ffffffff,
//     -1px  1px 0 #ffffffff,
//      1px  1px 0 #ffffffff;

//     display: flex;
//     justify-content: center;
//     align-items: center;
//     padding: 8px;
//     box-sizing: border-box;
//     text-align: center;
// `;


function TarotCard({ cardData }) {
    const [isFlipped, setIsFlipped] = useState(false);

    function flipCard() {
        setIsFlipped(!isFlipped);
    }

    const meaning = cardData?.reversed ? cardData?.reversedMeaning : cardData?.meaning;

    return (
        <div className="shrink-0 w-[260px] h-[410px]">
            <ReactCardFlip flipDirection='horizontal' isFlipped={isFlipped}>
                <div className="grid w-[220px] h-[380px] m-0">
                    <div onClick={flipCard} className="w-[200px] h-[350px] border border-solid border-black rounded-card my-[20px] mx-auto overflow-hidden">
                        {/* this is going to be the same for every card */}
                        <img src={cardBackImage} className="w-full h-full object-fill object-center" />
                    </div>
                </div>

                <div className="inline-block p-[16px] rounded-[25px] transition-transform duration-1000 ease-[ease] hover:scale-115 hover:transition-all hover:bg-[radial-gradient(circle,rgba(63,94,251,0.25)_0%,rgba(252,70,107,0.25)_100%)] hover:blur-[0px] hover:shadow-[0_0_30px_rgba(63,94,251,0.4),0_0_60px_rgba(252,70,107,0.3),0_0_90px_rgba(63,94,251,0.2)]">
                    
                    <div className="grid w-[220px] h-[380px] m-0">
                        
                        {/* CardData */}
                        <div className="w-[160px] h-[90px] ml-auto mr-auto mt-[-10px] [grid-area:1/1/2/2] z-2 bg-card-surface shadow-surface rounded-[10px] text-[14px] font-[500] text-center flex text-black [text-shadow:-1px_-1px_0_#ffffffff,1px_-1px_0_#ffffffff,-1px_1px_0_#ffffffff,1px_1px_0_#ffffffff] justify-center items-center p-[8px] box-border">
                            {meaning} 
                        </div>

                        <div className="w-[200px] h-[350px] border border-solid border-black rounded-card my-[20px] mx-auto overflow-hidden [grid-area:1/1/2/2] shadow-surface">
                            <img src={cardData?.image} style={{transform: cardData?.reversed ? 'rotate(180deg)' : 'none'}} className="w-full h-full object-fill object-center" />
                        </div>

                    </div>
                    
                </div>

            </ReactCardFlip>
        </div>
    );
}

export default TarotCard;