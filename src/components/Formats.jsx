import React from 'react'

function Card({title, desc}){
  return (
    <div className="card p-4 flex gap-4 items-start">
      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50" />
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-[var(--muted)] text-sm mt-1 max-w-lg">{desc}</p>
      </div>
    </div>
  )
}

export default function Formats(){
  return (
    <section className="my-8 grid gap-4">
      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Общая-группа" desc="2 раза в неделю, продолжительность 1.5–2 часа. Подходит тем, кто предпочитает бюджетную подготовку." />
        <Card title="Мини-группа" desc="До 8 человек, интенсивная подготовка с обратной связью от преподавателя." />
        <Card title="Индивидуальные занятия" desc="Полный персонализированный план и гибкий график." />
      </div>
    </section>
  )
}
