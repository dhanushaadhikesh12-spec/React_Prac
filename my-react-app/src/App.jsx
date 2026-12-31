import { useState } from "react";
function Welcome(){
  return(
    <div>
    <h1>Student dashboard</h1>
    </div>
  )
}

function Student({name , course , age }){
  return(
    <div>
      <p>Student : {name}</p>
      <p>Couse : {course}</p>
      <p> Age : {age}</p>

    </div>
  )
}

function App(){
  const [count,setCount] = useState(0);
  return(
    <>
    <Welcome />
    <Student name = "Dhanush" course= "Cs" age={20}/>
    <Student name="Sidd" course = "CSE" age ={19}/>
    <Student name="Sree" course= "AIML" age = {30}/>
    <p>Count : {count}</p>
    <button onClick={()=>setCount(count+1)}>Add</button>
    <button onClick={()=>setCount(count-1)}>Subtract</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </>
  )

}
export default App;