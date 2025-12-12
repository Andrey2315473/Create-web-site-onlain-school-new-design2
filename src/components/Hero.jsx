import React from 'react'

export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center my-8">
      <div>
        <h1 className="hero-title">Онлайн-школа<br/>курсы подготовки к<br/>государственным экзаменам</h1>
        <p className="text-[var(--muted)] mt-4 max-w-xl">UpSkill — это ваш ключ к успешной сдаче экзаменов. Наши преподаватели — квалифицированные специалисты в своей сфере, которые помогут подготовиться максимально практично.</p>
        <div className="mt-6 flex gap-3">
          <button className="btn-primary px-4 py-2 rounded-lg bg-[var(--accent)] text-white">Первое занятие</button>
          <button className="px-4 py-2 rounded-lg border">Подробнее</button>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold">Форматы обучения</h3>
          <p className="text-[var(--muted)]">Групповые, мини-группы, индивидуальные занятия — выберите удобный формат.</p>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="hero-graphic"></div>
      </div>
    </section>
  )
}
