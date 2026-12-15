import { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import cardBackImage from '/images/card-images/back.jpg';

const cardFrame = 'box-border block w-[202px] h-[352px] overflow-hidden rounded-card border border-solid border-black shadow-surface';

function TarotCard({ cardData }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const meaning = cardData?.reversed ? cardData?.reversedMeaning : cardData?.meaning;

    return (
        <div className="w-[260px] max-w-full shrink-0">
            <ReactCardFlip flipDirection="horizontal" isFlipped={isFlipped}>
                <div className="grid justify-items-center pb-[60px]">
                    <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        disabled={isFlipped}
                        className={`${cardFrame} p-0 hover:border-accent`}
                    >
                        <img src={cardBackImage} alt="Reveal card" className="block h-full w-full" />
                    </button>
                </div>

                <div
                    aria-hidden={!isFlipped}
                    className="mx-auto grid w-[252px] max-w-full justify-items-center relative -top-[20px] pt-[20px] pb-[40px] rounded-[25px] transition-transform duration-1000 ease-[ease] hover:scale-115 hover:transition-all hover:bg-[radial-gradient(circle,rgba(63,94,251,0.25)_0%,rgba(252,70,107,0.25)_100%)] hover:blur-[0px] hover:shadow-[0_0_30px_rgba(63,94,251,0.4),0_0_60px_rgba(252,70,107,0.3),0_0_90px_rgba(63,94,251,0.2)]"
                >
                    <div className="relative">
                        <div className={cardFrame}>
                            <img
                                src={cardData?.image}
                                alt={`${cardData?.name}${cardData?.reversed ? ' reversed' : ''}`}
                                className={`block h-full w-full ${cardData?.reversed ? 'rotate-180' : ''}`}
                            />
                        </div>
                        <div className="w-[160px] h-[90px] absolute inset-x-0 mx-auto bottom-[-30px] z-2 bg-card-surface shadow-surface rounded-[10px] text-[14px] font-[500] text-center flex text-black [text-shadow:-1px_-1px_0_#ffffffff,1px_-1px_0_#ffffffff,-1px_1px_0_#ffffffff,1px_1px_0_#ffffffff] justify-center items-center p-[8px] box-border">
                            {meaning}
                        </div>
                    </div>
                </div>
            </ReactCardFlip>
        </div>
    );
}

export default TarotCard;
