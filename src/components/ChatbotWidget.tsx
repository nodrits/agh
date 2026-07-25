'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, ChevronRight } from 'lucide-react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Salam! Welcome to Ammara Girls Hostel Assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const knowledgeBase: Record<string, string> = {
    'price': 'Room Prices:\n• 3 Seater Room: Rs. 17,500/month\n• 4 Seater Room: Rs. 16,500/month\n\nOne-time Fees:\n• Security Deposit: Rs. 2,000 (Refundable)\n• Registration Fee: Rs. 3,000 (Non-refundable)',
    'cost': 'Room Prices:\n• 3 Seater Room: Rs. 17,500/month\n• 4 Seater Room: Rs. 16,500/month\n\nOne-time Fees:\n• Security Deposit: Rs. 2,000 (Refundable)\n• Registration Fee: Rs. 3,000 (Non-refundable)',
    'rent': 'Room Prices:\n• 3 Seater Room: Rs. 17,500/month\n• 4 Seater Room: Rs. 16,500/month',
    'location': 'We are located at:\nRange Road, Imran St, Qasim Market Afshan Colony, Rawalpindi, 46000\n\nNearby Universities:\n• NUST (3.5 km)\n• FAST-NUCES (4.2 km)\n• COMSATS (5.0 km)\n• ARID Agriculture University\n• NUML',
    'address': 'We are located at:\nRange Road, Imran St, Qasim Market Afshan Colony, Rawalpindi, 46000',
    'nearby': 'Nearby Universities:\n• NUST (3.5 km)\n• FAST-NUCES (4.2 km)\n• COMSATS (5.0 km)\n• ARID Agriculture University\n• NUML\n• Riphah University\n• Roots Ivy',
    'university': 'Nearby Universities:\n• NUST (3.5 km)\n• FAST-NUCES (4.2 km)\n• COMSATS (5.0 km)\n• ARID Agriculture University\n• NUML',
    'amenities': 'Our Amenities:\n• High-Speed WiFi\n• Generator/UPS Backup\n• 3-Time Mess/Food Service\n• 24/7 Security & CCTV\n• Laundry Service\n• Clean Water Supply\n• Study Area\n• Parking\n• Recreation Room',
    'facilities': 'Our Facilities:\n• High-Speed WiFi\n• Generator/UPS Backup\n• 3-Time Mess/Food Service\n• 24/7 Security & CCTV\n• Laundry Service\n• Clean Water Supply\n• Study Area\n• Parking\n• Recreation Room',
    'wifi': 'Yes, we provide high-speed WiFi connectivity throughout the hostel premises 24/7.',
    'security': 'We have comprehensive security:\n• 24/7 Security Personnel\n• CCTV Surveillance\n• Secure Entry System\n• Visitor Verification\n• Emergency Support',
    'food': 'We have a fully functional mess facility that provides nutritious meals 3 times a day (Breakfast, Lunch, Dinner).',
    'mess': 'We have a fully functional mess facility that provides nutritious meals 3 times a day (Breakfast, Lunch, Dinner).',
    'laundry': 'Yes, we have convenient laundry facilities available for all residents.',
    'parking': 'Yes, we provide secure parking facility for residents who own vehicles.',
    'enroll': 'To enroll:\n1. Fill out the enrollment form at /enroll\n2. Submit CNIC/B-Form\n3. Pay Security Deposit (Rs. 2,000) and Registration Fee (Rs. 3,000)\n4. Sign the agreement\n\nOr click here: /enroll',
    'booking': 'To book a room:\n1. Visit /enroll page\n2. Fill in your details\n3. Select room type (3 Seater or 4 Seater)\n4. Submit via WhatsApp\n\nOr contact us directly on WhatsApp: https://wa.me/923425056818',
    'contact': 'Contact Information:\nPhone: 0342 5056818\nWhatsApp: https://wa.me/923425056818\nEmail: info@ammaragirlshostel.com\nAddress: Range Road, Imran St, Qasim Market Afshan Colony, Rawalpindi, 46000',
    'phone': 'Phone: 0342 5056818\nWhatsApp: https://wa.me/923425056818',
    'whatsapp': 'WhatsApp: https://wa.me/923425056818\nOr call: 0342 5056818',
    'room': 'We offer:\n• 3 Seater Room: Rs. 17,500/month\n• 4 Seater Room: Rs. 16,500/month\n\nAll rooms include: AC, Attached Bathroom, WiFi, Study Table, Wardrobe, Laundry Service',
    'rooms': 'We offer:\n• 3 Seater Room: Rs. 17,500/month\n• 4 Seater Room: Rs. 16,500/month\n\nAll rooms include: AC, Attached Bathroom, WiFi, Study Table, Wardrobe, Laundry Service',
    'deposit': 'Security Deposit: Rs. 2,000 (Refundable)\nThis is refundable at the time of checkout, subject to deduction for any damages or outstanding dues.',
    'registration': 'Registration Fee: Rs. 3,000 (Non-refundable)\nThis is a one-time enrollment fee.',
    'hello': 'Salam! Welcome to Ammara Girls Hostel. How can I assist you today? You can ask me about:\n• Room prices\n• Location\n• Amenities\n• Enrollment process\n• Contact information',
    'hi': 'Salam! Welcome to Ammara Girls Hostel. How can I assist you today?',
    'salam': 'Salam! Welcome to Ammara Girls Hostel. How can I assist you today?',
    'assalam': 'Walaikum Assalam! How can I help you today?',
  }

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Check for keywords in the message
    for (const [keyword, response] of Object.entries(knowledgeBase)) {
      if (lowerMessage.includes(keyword)) {
        return response
      }
    }

    // Default response
    return 'Thank you for your question! For more detailed information, please:\n• Call us: 0342 5056818\n• WhatsApp: https://wa.me/923425056818\n• Visit our contact page: /contact\n\nOur team will be happy to help you!'
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage])

    const botResponse: Message = {
      id: messages.length + 2,
      text: getBotResponse(inputValue),
      sender: 'bot',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botResponse])
    setInputValue('')
  }

  const handleQuickAction = (action: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      text: action,
      sender: 'user',
      timestamp: new Date(),
    }
    setMessages([...messages, userMessage])

    const botResponse: Message = {
      id: messages.length + 2,
      text: getBotResponse(action),
      sender: 'bot',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, botResponse])
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110"
          aria-label="Open chat"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg">Hostel AI Assistant</h3>
              <p className="text-xs text-white/80">Always here to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 ${message.sender === 'user' ? 'flex justify-end' : 'flex justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-white text-text-primary shadow-md'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 bg-white border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleQuickAction('Room Prices?')}
                className="text-xs bg-secondary-bg text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition-colors"
              >
                Room Prices?
              </button>
              <button
                onClick={() => handleQuickAction('Hostel Location?')}
                className="text-xs bg-secondary-bg text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition-colors"
              >
                Location?
              </button>
              <button
                onClick={() => handleQuickAction('Enrollment Process?')}
                className="text-xs bg-secondary-bg text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition-colors"
              >
                Enrollment?
              </button>
              <button
                onClick={() => handleQuickAction('Contact WhatsApp')}
                className="text-xs bg-secondary-bg text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition-colors"
              >
                WhatsApp
              </button>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatbotWidget