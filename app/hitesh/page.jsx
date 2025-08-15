"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button" ;
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"


export default function Hitesh() {

  const [message, setMessage] = useState("")
  const [response, setResponse] = useState("")
  const [streaming, setStreaming] = useState("")
  const [loading, setLoading] = useState("")
  const [streamResponse, setstreamResponse] = useState("")

  // method that will collect the data and send it to the backend
  const handleChat = async () => {
    setLoading(true)
    setResponse("")

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({message, promptType: "hitesh"}) // the data comes in the string
      }) 

      const data = await res.json()
        setResponse(data.response) // stored the response in json format in data
      
    } catch (error) {
      setResponse("Error: " + error.message)
    }
    setLoading(false)
  }


  return (

    <div >
      <h1 className="flex flex-col items-center justify-center min-h-screen bg-gray-200">
         Haanji, Main hu Hitesh Chaudhary. 

         {/* for sending the msg  */}
     <div className="flex justify-center items-center mt-10 " >
    <Textarea
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="Type your message here..."
    className="w-full max-w-3xl h-40 md:h-56 px-6 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
    </div>

        {/* button  */}
        <div>
          <Button 
          onClick={handleChat}
          className="bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full items-center justify-center"
          style={{padding: "10px 20px"}}> 
          {loading? "Loading..." : "Chat"} 
          </Button>

          {/* the response  */}
          <Card className="w-full max-w-2xl">
          <CardHeader>
          <h2 className="text-xl font-semibold">Response</h2>
          </CardHeader>
          <CardContent>

        <ScrollArea className="w-full max-w-3xl h-40 md:h-56 border border-gray-300 rounded-xl shadow-sm">
          <pre className="p-4 text-lg whitespace-pre-wrap break-words">
          {response}
          </pre>
        </ScrollArea>


      </CardContent>
    </Card>
        </div>
      </h1>
    </div>
    
  );
}
