import React from 'react'

const list = [
  {name:'Ольга Сергеевна', title:'профессор гуманитарных наук'},
  {name:'Пётр Афонасьевич', title:'профессор математических наук'},
  {name:'Олег Дмитриевич', title:'программист senior'},
]

export default function Teachers(){
  return (
    <section id="teachers" className="my-8">
      <h2 className="text-2xl font-bold mb-2">Наши преподаватели</h2>
      <p className="text-[var(--muted)] mb-4">Опытные специалисты, готовящие к реальным экзаменам.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {list.map((t,i)=>(
          <div key={i} className="card p-4 flex flex-col items-start gap-3">
            <div className="w-full h-36 bg-gray-100 rounded-lg"></div>
            <div className="w-full">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-[var(--muted)]">{t.title}</p>
            </div>
            <div className="mt-auto w-full">
              <button className="w-full px-4 py-2 rounded-lg bg-[var(--accent)] text-white">Выбрать</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
