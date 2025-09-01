import React, { useEffect, useState } from 'react';

const WebSocketComponent = () => {
  const [messages, setMessages] = useState([]); // State to store chat messages
  const [input, setInput] = useState(''); // State to store the current input from the user
  const [socket, setSocket] = useState(null); // State to store the WebSocket connection

  useEffect(() => {
    // Create a WebSocket connection to the Node.js server
    const ws = new WebSocket('ws://localhost:5001');
    
    ws.onopen = () => {
      console.log('Connected to the WebSocket server'); // Log when the WebSocket connection is successfully opened
    };

    ws.onmessage = (event) => {
      console.log('Message from server:', event.data); // Log any message received from the server

      // Check if the message is a Blob (binary data)
      if (event.data instanceof Blob) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const messageText = reader.result; // Convert Blob to text
          console.log('Converted Blob to text:', messageText);
          setMessages((prevMessages) => [...prevMessages, messageText]); // Update state with the new message
        };
        reader.readAsText(event.data); // Read the Blob as text
      } else {
        // If it's not a Blob, handle it as regular text
        setMessages((prevMessages) => [...prevMessages, event.data]); // Update state with the new message
      }
    };

    ws.onerror = (error) => {
      console.log('WebSocket error:', error); // Log any error that occurs in the WebSocket connection
    };

    ws.onclose = () => {
      console.log('WebSocket connection closed'); // Log when the WebSocket connection is closed
    };

    setSocket(ws); // Store the WebSocket connection in state

    // Cleanup function to close WebSocket connection on component unmount
    return () => {
      if (ws) ws.close();
    };
  }, []);

  const sendMessage = () => {
    // Check if there's a socket connection and it's open, and there's input to send
    if (socket && socket.readyState === WebSocket.OPEN && input) {
      socket.send(input); // Send the input as a message through the WebSocket
      setInput(''); // Clear the input field after sending
    }
  };

  return (
    <div>
      <h2>WebSocket Communication</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)} // Update the input state as the user types
        />
        <button onClick={sendMessage}>Send</button>
      </div>
      <div>
        <h3>Messages:</h3>
        <ul>
          {messages.map((message, index) => (
            <li key={index}>{message}</li> // Display each message in a list item
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WebSocketComponent;
