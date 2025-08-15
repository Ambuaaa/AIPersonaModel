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
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-purple-50 to-white">
  {/* Navbar */}
  <nav className="w-full bg-white shadow-md py-4 px-6 flex justify-between items-center">
    <h1 className="text-2xl md:text-3xl font-bold text-purple-400">Abhishek</h1>
    <ul className="flex gap-6 text-gray-700 font-medium">
      <li><a href="https://www.piyushgarg.dev/" className="hover:text-purple-600 transition-colors">Piyush Garg</a></li>
      <li><a href="https://hiteshchoudhary.com/" className="hover:text-purple-600 transition-colors">Hitesh Chaudhary</a></li>
    </ul>
  </nav>

  {/* Main Content */}
  <main className="flex flex-col items-center justify-center flex-1 p-6">
    {/* Welcome Heading */}
    <h3 className="text-4xl md:text-6xl font-extrabold text-purple-400 text-center mb-16 animate-fade-in">
      Welcome to AI Persona Model
    </h3>

    {/* Buttons */}
    <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
      {/* Hitesh Button */}
      <div className="flex justify-center items-center p-4 md:p-6">
        <a href="/hitesh">
          <Button className="px-20 md:px-32 py-8 md:py-12 text-3xl md:text-4xl font-bold bg-purple-400 text-white hover:bg-purple-700 rounded-3xl shadow-2xl transition-transform transform hover:scale-105">
            Hitesh
          </Button>
        </a>
      </div>

      {/* Piyush Button */}
      <div className="flex justify-center items-center p-4 md:p-6">
        <a href="/piyush">
          <Button className="px-20 md:px-32 py-8 md:py-12 text-3xl md:text-4xl font-bold bg-purple-400 text-white hover:bg-purple-700 rounded-3xl shadow-2xl transition-transform transform hover:scale-105">
            Piyush
          </Button>
        </a>
      </div>
    </div>
  </main>

  {/* Footer */}
  <footer className="w-full bg-purple-400 text-white py-6 mt-auto">
    <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto px-6">
      <p className="text-center md:text-left">&copy; 2025 Made by Abhishek. All rights reserved.</p>
      <div className="flex gap-4 mt-4 md:mt-0">
        <a href="https://x.com/ambuaaaa" target="_blank" className="hover:text-gray-300 transition-colors">Twitter</a>
        <a href="https://www.linkedin.com/in/abhishek-kumar1902/" target="_blank" className="hover:text-gray-300 transition-colors">Linkdein</a>
        <a href="https://github.com/Ambuaaa" target="_blank" className="hover:text-gray-300 transition-colors">Github</a>
      </div>
    </div>
  </footer>
</div>
    
  );
}
