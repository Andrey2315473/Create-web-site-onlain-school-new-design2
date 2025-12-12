import React from 'react'
import { Send, MessageCircle, Phone } from 'lucide-react'

export default function Contacts(){
  return (
    <section id="contacts" className="my-8">
      <h2 className="text-2xl font-bold mb-2">Связаться с нами</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <p className="flex items-center gap-2"><Send /> Telegram: <strong>@UpSkill</strong></p>
          <p className="flex items-center gap-2 mt-2"><MessageCircle /> WhatsApp: <strong>UpSkill</strong></p>
          <p className="flex items-center gap-2 mt-2"><Phone /> Телефон: <strong>+7 (000) 000-00-00</strong></p>
        </div>
        <div className="card p-6 flex items-center justify-center">
          <div className="w-full h-48 bg-gray-50 rounded-lg"></div>
        </div>
      </div>
    </section>
  )
}
