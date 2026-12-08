//the home page - welcomes user and has the start reading button
// hi y/n(if signed in), think of a question, set your intentions, and choose your reading type(?)
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';

function Home() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            //wrapper
            <div className="flex flex-col justify-center items-center gap-[45px] min-h-screen w-screen">
                <div>is Loading</div>
            </div>
        )
    }

    return (
        //wrapper
        <div className="flex flex-col justify-center items-center gap-[45px] min-h-screen w-screen">
            {/* content */}
            <div className="flex w-full [@media(max-width:888px)]:flex-col [@media(max-width:888px)]:items-center">
                {/* kippy block */}
                <div className="flex flex-1 justify-center bg-black h-[550px] m-[40px] [@media(max-width:888px)]:-order-1 [@media(max-width:888px)]:w-[550px] [@media(max-width:888px)]:h-[200px] [@media(max-width:888px)]:pt-[40px] [@media(max-width:888px)]:pb-[40px]">
                    <p>meow its me kippy</p>
                </div>
                {/* container */}
                <div className="flex flex-2 flex-col items-center justify-center gap-[50px] p-[10px]">
                    {/* text */}
                    <div className="items-center text-center bg-panel rounded-panel w-[550px] h-[100px] p-[10px] text-black font-[420]">
                        <p>Hi {user?.displayName || "Friend"}!</p>
                        <p>Think of a question, set your intentions, and choose a reading!</p>
                    </div>
                    {/* reading options */}
                    <div className="flex flex-col items-center justify-center gap-[40px] pb-[20px]">
                        {/* navigate */}
                        <Link to='/Reading' className="text-black hover:bg-none hover:text-accent">
                            {/* reading buttons */}
                            <Button className="text-[1em] h-[55px] w-[200px]">
                                General
                            </Button>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;