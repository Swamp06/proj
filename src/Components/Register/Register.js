import React from 'react'

export default function Register() {
  return (
    <div className='form'>
        <h1>Регистрация</h1>
        <label>Имя</label>
        <input placeholder='Имя'/>
        <label>Фамилия</label>
        <input placeholder='Фамилия'/>
        <label>Email</label>
        <input placeholder='Email'/>
        <label>Пароль</label>
        <input placeholder='Пароль'/>
    </div>
  )
}
