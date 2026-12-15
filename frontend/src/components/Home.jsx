// Home: choose a reading and optionally add an intention.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';
import { readingTypes } from '../../../shared/readings';

function Home() {
    const { user, isLoading } = useAuth();

    const [selectedType, setSelectedType] = useState("general");
    const [intention, setIntention] = useState("");
    const selectedReading = readingTypes[selectedType];

    const navigate = useNavigate();

    const handleDraw = (event) => {
        event.preventDefault();

        navigate('/Reading', {
            state: {
                readingType: selectedType,
                intention: intention.trim(),
            },
        });
    };

    if (isLoading) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center text-black">
                <p role="status">Loading...</p>
            </div>
        );
    }

    return (
        <main className="box-border flex min-h-screen w-full items-center justify-center px-[20px] pt-[90px] pb-[40px] text-black sm:px-[40px]">
            <div className="flex w-full max-w-[1200px] items-center gap-[40px] [@media(max-width:888px)]:flex-col">
                {/* Kippy artwork placeholder */}
                <div className="flex h-[550px] min-w-0 flex-1 justify-center bg-black text-white [@media(max-width:888px)]:h-[200px] [@media(max-width:888px)]:w-full [@media(max-width:888px)]:max-w-[600px] [@media(max-width:888px)]:flex-none">
                    <p>meow its me kippy</p>
                </div>

                <div className="flex w-full min-w-0 flex-2 flex-col items-center gap-[30px] [@media(max-width:888px)]:flex-none">
                    <div className="box-border w-full max-w-[600px] rounded-panel bg-panel p-[20px] text-center">
                        <h1 className="m-0 text-[30px] font-medium">Hi {user?.displayName || "Friend"}!</h1>
                        <p className="mb-0 mt-[12px] leading-relaxed">What would you like guidance on today?</p>
                    </div>

                    <form onSubmit={handleDraw} className="flex w-full max-w-[600px] flex-col gap-[24px]">
                        <fieldset className="m-0 min-w-0 border-0 p-0">
                            <legend className="mb-[14px] w-full p-0 text-center text-[20px]">
                                Choose your reading
                            </legend>

                            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                                {Object.entries(readingTypes).map(([type, reading]) => (
                                    <label
                                        key={type}
                                        className={`box-border flex min-h-[60px] cursor-pointer items-center gap-[12px] rounded-panel border-2 border-solid p-[16px] shadow-surface transition-colors hover:border-accent focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent ${
                                            selectedType === type
                                                ? 'border-accent bg-panel'
                                                : 'border-transparent bg-control'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="readingType"
                                            value={type}
                                            checked={selectedType === type}
                                            onChange={(event) => setSelectedType(event.target.value)}
                                            aria-describedby={selectedType === type ? 'reading-description' : undefined}
                                            className="m-0 h-[16px] w-[16px] shrink-0 cursor-pointer accent-accent [color-scheme:light]"
                                        />
                                        <span className="min-w-0 text-[18px] font-medium leading-snug">
                                            {reading.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            <p id="reading-description" aria-live="polite" aria-atomic="true" className="mb-0 mt-[16px] min-h-[3em] text-center text-[16px] leading-relaxed">
                                {selectedReading.description}
                            </p>
                        </fieldset>

                        <details className="box-border rounded-panel bg-panel p-[16px]">
                            <summary className="cursor-pointer rounded-control text-[16px] leading-relaxed hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                                Add a question or intention <span className="text-[14px]">(optional)</span>
                            </summary>
                            <label htmlFor="intention" className="sr-only">Your question or intention (optional)</label>
                            <textarea
                                id="intention"
                                name="intention"
                                rows={3}
                                value={intention}
                                onChange={(event) => setIntention(event.target.value)}
                                placeholder={selectedReading.intentionEx}
                                maxLength={300}
                                className="mt-[12px] box-border block w-full min-w-0 resize-y rounded-control border-2 border-solid border-transparent bg-white p-[12px] font-pixel text-[16px] leading-relaxed text-black caret-black outline-none placeholder:font-pixel placeholder:text-black/60 focus:border-accent"
                            />
                        </details>

                        <Button type="submit" className="min-h-[55px] w-[200px] max-w-full self-center text-[18px]">
                            Draw Cards
                        </Button>
                    </form>
                </div>
            </div>
        </main>
    );
}

export default Home;
