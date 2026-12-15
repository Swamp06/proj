import React from 'react'
import { useState } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate , Link } from 'react-router-dom'
import { registerUser } from '../../features/authSlice'

export default function Register() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {loading , error} = useSelector((state) =>{
        return state.auth
    })
    const [firstname , setFirstName] = useState('')
    const [lastname , setLastName] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [avatar , setAvatar] = useState('')

    const handleRegister = async ()=>{
        const result = await dispatch(registerUser({firstname, lastname , email , password , avatar}))
        if (registerUser.fulfilled.match(result)) {
            navigate("/home")
        }
    }

    return (
    <div className='form'>
        <h1>Регистрация</h1>
        <label>Имя</label>
        <input placeholder='Имя' value={firstname} onChange={(e) => setFirstName(e.target.value)} />
        <label>Фамилия</label>
        <input placeholder='Фамилия' value={lastname} onChange={(e) => setLastName(e.target.value)} />
        <label>Email</label>
        <input placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Пароль</label>
        <input placeholder='Пароль' value={password} onChange={(e) => setPassword(e.target.value)} />
        <label>Аватар</label>
        <input placeholder='Аватар' value={avatar} onChange={(e) => setAvatar(e.target.value)} />
        {error && <p>{error}</p>}
        <button disabled={loading} onClick={() => handleRegister()}>{loading ? "Загрузка..." : "Зарегистрироваться"}</button>
    </div>
  )
}
