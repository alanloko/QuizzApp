import { useState } from 'react';

export default function ProgressBar() {
    const [progress, setProgress] = useState(0);

    function handleClick() {
        setProgress(prev => prev + 10);
    }

    return (<div>
        <h1>Progress Bar</h1>
        <div style={{ width: "100%", backgroundColor: "#e0e0e0", borderRadius: "4px" }}>
            <div
                style={{
                    width: `${progress}%`,
                    backgroundColor: "#007bff",
                    height: "24px",
                    borderRadius: "4px",
                }}
            ></div>
        </div>
        <p>{progress}% Complete</p>
        <button onClick={handleClick} disabled={progress >= 100}>Increase Progress</button>
    </div>)
}