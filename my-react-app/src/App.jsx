import { useState } from "react";
function App(){
  const [isloggedin , setloggedin] = useState(false);
  return(
    <div>
      {
        isloggedin ? (<h1> Welcome </h1>) : (<h1>Please Login </h1>)
      }
      <button onClick={()=> setloggedin(!isloggedin)}>Login / Logout</button>
    </div>
  )
}
export default App