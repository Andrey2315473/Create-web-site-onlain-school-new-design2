import React from 'react'

function Course({title, duration, prices, highlight}){
  return (
    <div className={'p-6 rounded-xl '+ (highlight ? 'bg-gradient-to-br from-blue-500 to-blue-400 text-white' : 'bg-white') }>
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-lg bg-white/30" />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className="mt-4 text-sm">{duration}</p>
      <ul className="mt-4 list-disc list-inside text-sm">
        {prices.map((p,i)=> <li key={i}>{p}</li>)}
      </ul>
      <div className="mt-6">
        <button className={'px-4 py-2 rounded-lg '+ (highlight ? 'bg-white text-blue-600' : 'bg-blue-500 text-white')}>Выбрать курс</button>
      </div>
    </div>
  )
}

export default function Courses(){
  const list = [
    {title:'Уверенный гуманитарий', duration:'2.5 месяца', prices:['Индивидуальный: 15.000₽','Мини-группа: 9.000₽']},
    {title:'Уверенный Физ-Мат', duration:'3.5 месяца', prices:['Индивидуальный: 16.999₽','Мини-группа: 11.980₽'], highlight:true},
    {title:'МИКС', duration:'4 месяца', prices:['Индивидуальный: 19.960₽','Мини-группа: 15.980₽']},
  ]
  return (
    <section id="courses" className="my-8">
      <h2 className="text-2xl font-bold mb-4">Наши лучшие курсы</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {list.map((c,i)=>(<Course key={i} {...c} />))}
      </div>
    </section>
  )
}
