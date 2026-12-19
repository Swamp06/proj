import React, { use, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate , Link } from 'react-router-dom'
import { fetchProfile } from '../../features/authSlice'

export default function Profile() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {user , token} = useSelector((state) =>{
            return state.auth
        })
    
    useEffect(()=>{
        if (token && !user) {
            dispatch(fetchProfile())
        }
    } , [token , user , dispatch])
  return (
    <>

        <div className='profile'>
            <p>{user?.firstname}</p>
            
        </div>

    </>
  )
}
