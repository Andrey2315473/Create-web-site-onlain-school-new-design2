import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const data = [
  {id:1, user:'Анна', text:'Благодаря курсу сдала экзамен на 95 баллов!'}, 
  {id:2, user:'Игорь', text:'Отличные преподаватели и понятный материал.'},
  {id:3, user:'Мария', text:'Рекомендую. Много практики и поддержки.'},
]

export default function Testimonials(){
  const [idx, setIdx] = useState(0)
  useEffect(()=>{
    const t = setInterval(()=> setIdx(i => (i+1)%data.length), 4500)
    return ()=> clearInterval(t)
  },[])

  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold mb-4">Отзывы</h2>
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="card p-6">
          <h3 className="font-semibold">Курс МИКС</h3>
          <p className="text-sm text-[var(--muted)] mt-2">Подробная программа и практика по всем предметам.</p>
          <ul className="mt-4 text-sm list-disc list-inside">
            <li>Индивидуальный курс: 19.960₽</li>
            <li>Вебинар: 16.890₽</li>
            <li>Мини-группа: 15.980₽</li>
          </ul>
          <div className="mt-6">
            <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white">Выбрать курс</button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative card p-4 flex items-center justify-between">
            <button aria-label='prev' className='p-2' onClick={()=> setIdx(i => (i-1+data.length)%data.length)}><ChevronLeft /></button>
            <div className="flex-1 px-4">
              <p className="font-bold">{data[idx].user}</p>
              <p className="text-[var(--muted)] mt-2">{data[idx].text}</p>
            </div>
            <button aria-label='next' className='p-2' onClick={()=> setIdx(i => (i+1)%data.length)}><ChevronRight /></button>
          </div>
          <div className="flex gap-2 justify-center">
            {data.map((d,i)=> (
              <button key={d.id} onClick={()=> setIdx(i)} className={'w-3 h-3 rounded-full '+(i===idx?'bg-[var(--accent)]':'bg-gray-300')}></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
