import React, { useState } from 'react'
import { Menu, X, Search } from 'lucide-react'

export default function Header(){
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container flex items-center gap-6 py-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="brand text-xl">UpSkill</div>
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2">
            <Search size={16} />
            <input className="bg-transparent outline-none text-sm" placeholder="Поиск..." />
          </div>
        </div>

        <nav className={'hidden md:flex items-center gap-6'}>
          <a className='nav-link' href='#'>Главная</a>
          <a className='nav-link' href='#about'>О школе</a>
          <a className='nav-link' href='#courses'>Каталог курсов</a>
          <a className='nav-link' href='#teachers'>Преподаватели</a>
          <a className='nav-link' href='#contacts'>Контакты</a>
        </nav>

        <button className='md:hidden p-2' onClick={() => setOpen(v => !v)} aria-label="toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${open ? 'block' : 'hidden'} border-t bg-white`}>
        <div className='flex flex-col gap-2 p-4'>
          <a className='nav-link' href='#'>Главная</a>
          <a className='nav-link' href='#about'>О школе</a>
          <a className='nav-link' href='#courses'>Каталог курсов</a>
          <a className='nav-link' href='#teachers'>Преподаватели</a>
          <a className='nav-link' href='#contacts'>Контакты</a>
        </div>
      </div>
    </header>
  )
}
