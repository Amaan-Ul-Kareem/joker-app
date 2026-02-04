import { useState, useEffect } from "react";
import "./Joker.css";

export default function Joker() {
    const [joke, setJoke] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isRevealed, setIsRevealed] = useState(false);

    const url = "https://official-joke-api.appspot.com/random_joke";

    const getNewJoke = async () => {
        setLoading(true);
        setError(null);
        setIsRevealed(false); 
        
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Network response was not ok");
            const jsonResponse = await response.json();
            setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
        } catch (err) {
            setError("Failed to fetch a joke. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getNewJoke();
    }, []);

    return (
        <div className="joker-container">
            <h3>Joker!</h3>

            {loading && <p className="status-text">🔄 Finding a funny one...</p>}
            {error && <p className="error-text">⚠️ {error}</p>}

            {!loading && !error && (
                <div className="joke-content">
                    <p className="joke-setup">{joke.setup}</p>
                    
                    {isRevealed ? (
                        <p className="joke-punchline fade-in">{joke.punchline}</p>
                    ) : (
                        <button className="reveal-btn" onClick={() => setIsRevealed(true)}>
                            Tell Me!
                        </button>
                    )}
                </div>
            )}

            <div className="footer">
                <button 
                    className="joker-button" 
                    onClick={getNewJoke} 
                    disabled={loading}
                >
                    {loading ? "Loading..." : "New Joke"}
                </button>
            </div>
        </div>
    );
}