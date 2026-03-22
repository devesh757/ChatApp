
import {useEffect,useState,useRef} from "react"
import './App.css'



function App(){
  const [Message,setMessage] = useState(["Hello","Hii","How are you ?"]);
   const wsRef = useRef<HTMLInputElement>(null);
   const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() =>{
    const ws = new WebSocket("http://localhost:8080");
    ws.onmessage = (event) => {
      setMessage(m => [...m,event.data])
    }
    wsRef.current = ws;
    ws.onopen = () =>{
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"red"
        }
      }))
    }
    return () => {
      ws.close()
    }
  },[])
  return (
    <div className="h-screen bg-black ">
      <br /><br /><br />
      <div className="h-[85vh] ">
        {Message.map((Message => 
         <div className="m-8">
           <span className="bg-red-400 font-bold text-white rounded-xl p-4 
         ">{Message}
         </span>
         </div>))}
      </div>
      <div className=" w-full bg-white rounded flex p-2 gap-2">
        <input type="text" placeholder="Type here" ref={inputRef} id="message"  className="flex-1 p-2 
        rounded-sm "></input>
        <button onClick={() =>{
          const message = inputRef.current?.value;
          wsRef.current.send(JSON.stringify({
        type:"chat",
        payload : {
          message: message
        }
          }))
        }} className="bg-red-600 text-black rounded-lg p-2">
          Send Message
        </button>
      </div>
     </div>
  )
}

export default App