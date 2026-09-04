import React, { useState } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'
import LoginNumber from '../components/LoginNumber'
import GoogleImage from '../assets_pure/Google_Image.png'
import SignInBackground from '../assets_pure/Sign_In_Background.jpg'

const SignInPage = () => {
  const [number, setNumber] = useState('')
  const [numberSubmitted, setNumberSubmitted] = useState(false)
  const navigate = useNavigate()

  const signin = useGoogleLogin({
    flow: 'auth-code',
    ux_mode: 'popup',
    redirect_uri: 'postmessage',

    onSuccess: async (codeResponse) => {
      try {
        const response = await api.post('/api/auth/google', {
          code: codeResponse.code,
          mobileNumber: number,
          redirect_uri: 'postmessage'
        })

        if (response.status === 200) {
          navigate('/')
        } else {
          console.error('Login failed: Something went wrong with the server response')
        }
      } catch (error) {
        const errorMsg = error?.response?.data?.error || error?.response?.data?.message || error.message
        console.error('Login failed:', errorMsg, error?.response?.data)
        alert(`Login failed: ${errorMsg}`)
      }
    },
    onError: (error) => { console.error('Google Sign-In Error:', error) }
  })

  return (
    <div className='relative w-full h-screen flex flex-col items-center justify-center gap-6'>
        <img src={SignInBackground} alt="Sign In Background" className='absolute top-0 left-0 w-full h-screen object-cover' />
        <LoginNumber number={number} setNumber={setNumber} setNumberSubmitted={setNumberSubmitted} />
        {numberSubmitted && (
          <button onClick={signin} className='relative flex items-center justify-center gap-2 bg-white py-2 px-6 rounded-xl hover:scale-110 active:scale-90 shadow-md'>
            <img src={GoogleImage} alt="Google logo" className='h-7 w-7 bg-cover' />
            <h4 className='font-semibold'>Sign In using Google</h4>
          </button>
        )}
    </div>
  )
}

export default SignInPage