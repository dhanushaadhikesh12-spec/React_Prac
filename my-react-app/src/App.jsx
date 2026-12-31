function Welcome(){
  return(
    <div>
      <p>Welcome to my App</p>
    </div>
  )
}

function About(){
  return(
  <div> 
    <p>This is my first project</p>
  </div>
  )
}



function App(){
  const age = 20;
  const name = "Dhanush"
  return(
    <div>
      
      <h1>Im {name}</h1>
      <h2>My age is {age}</h2>
      <Welcome />
      <About />
      
    </div>
  )
}

export default App