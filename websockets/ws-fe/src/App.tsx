import { useEffect, useRef, useState } from 'react';
import './App.css'

function App() {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);  

  function sendMessage() {
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      console.log('Socket not ready');
      return;
    }

    const message = inputRef.current?.value?.trim() || 'ping';
    
    if (!message) return;  // Empty mat bhejo
    
    socket.send(message);
    inputRef.current!.value = '';  // Clear input (safe kyunki pehle check kiya)
  }

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000');
    ws.onopen = () => setSocket(ws);
    ws.onmessage = (e) => alert(`PONG: ${e.data}`);
    ws.onclose = () => setSocket(null);
    
    return () => ws.close();
  }, []);

  return (
    <div>
      <input 
        ref={inputRef}  
        placeholder="Type message..." 
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button onClick={sendMessage}>Send Ping!</button>
    </div>
  );
}

export default App