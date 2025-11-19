import React, {useState} from 'react'

export default function ChatPage(){
  const [messages, setMessages] = useState([
    {role:'bot', text: 'Hey! I\'m Fitter4Lifepal — your friendly fitness pal. Tell me your goal and I\'ll create a plan!'}
  ])
  const [input, setInput] = useState('')

  function send(){
    if(!input) return
    setMessages(prev => [...prev, {role:'user', text: input}])
    // Mock bot reply
    setTimeout(()=> {
      setMessages(prev => [...prev, {role:'bot', text: 'Nice! I\'ve added that to your plan. (This is a mock reply)'}])
    }, 700)
    setInput('')
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Chat with Fitter4Lifepal</h2>
      <div className="bg-white rounded-lg shadow p-4 space-y-3 h-[60vh] overflow-auto">
        {messages.map((m,i)=> (
          <div key={i} className={m.role==='bot' ? 'text-left' : 'text-right'}>
            <div className={(m.role==='bot' ? 'inline-block bg-gray-100 text-gray-800' : 'inline-block bg-blue-500 text-white') + ' px-4 py-2 rounded-lg'}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 px-4 py-2 rounded border" placeholder="Type a message..." />
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
