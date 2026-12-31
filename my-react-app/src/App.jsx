import { useState } from "react";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div>
            <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
                Login / Logout
            </button>

            {isLoggedIn && <h1>Welcome back!</h1>}
        </div>
    )
}

export default App;