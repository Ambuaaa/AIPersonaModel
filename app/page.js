"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button" ;
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"


export default function Home() {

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
        body: JSON.stringify({message, promptType: "another"}) // the data comes in the string
      }) 

      const data = await res.json()
        setResponse(data.response) // stored the response in json format in data
      
    } catch (error) {
      setResponse("Error: " + error.message)
    }
    setLoading(false)
  }


  return (
<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
  <h3 className="text-3xl md:text-5xl font-bold mb-12  text-gray-800">
   Welcome
  </h3>

<div className="flex flex-col md:flex-row gap-12 justify-center items-center min-h-screen">
  {/* Hitesh Button */}
  <div className="flex justify-center items-center p-6 md:p-12">
    <a href="/hitesh">
      <Button className="px-16 md:px-28 py-8 md:py-12 text-3xl md:text-2xl font-bold bg-purple-600 text-white hover:bg-purple-700 rounded-2xl shadow-xl">
        Hitesh
      </Button>
    </a>
  </div>

  {/* Piyush Button */}
  <div className="flex justify-center items-center p-6 md:p-12">
    <a href="/piyush">
      <Button className="px-16 md:px-28 py-8 md:py-12 text-3xl md:text-2xl font-bold bg-purple-600 text-white hover:bg-purple-700 rounded-2xl shadow-xl">
        Piyush
      </Button>
    </a>
  </div>
</div>



    
  </div>


    
  );
}
