import { useState , useEffect} from 'react'
import axios from 'axios'

import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(()=>{
    axios.get('/api/jokes').then((response)=>{
      setJokes(response.data)
    })
    .catch((error) => {
      console.log(error);
      
    })
  },[])

  return (
    
    <>
      <h1>hello</h1>
      <h1>jokes:{jokes.length}</h1>

      {
        jokes.map((joke,index)=>(
           <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.des}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
