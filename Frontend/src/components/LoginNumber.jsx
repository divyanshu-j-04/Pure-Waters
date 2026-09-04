import React, { useState, useRef } from 'react'

const LoginNumber = ({number, setNumber, setNumberSubmitted}) => {

    const [confirmNumber, setConfirmNumber] = useState('')
    const [displayError, setDisplayError] = useState('')
    const formRef = useRef(null)

    function handleKeyDown(e) {
        if (number.length >= 10 && !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) {
            e.preventDefault()
        }
    }

    function handleNumber(e) {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10)
        setNumber(val)
    }

    function handleConfirmKeyDown(e) {
        if (confirmNumber.length >= 10 && !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) {
            e.preventDefault()
        }
    }

    function handleConfirmNumber(e) {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10)
        setConfirmNumber(val)
    }

    function handleSubmit(e) {
        e.preventDefault()
        
        if (number.length === 10 && confirmNumber.length === 10 && number === confirmNumber) {
            formRef.current.style.display = 'none'
            setNumberSubmitted(true)
        } else {
            if (number.length !== 10) {
                setDisplayError(<p className='mt-6 bg-red-600 text-white py-1 px-5 rounded'>Please enter a valid 10-digit number</p>)
            } else if (number !== confirmNumber) {
                setDisplayError(<p className='mt-6 bg-red-600 text-white py-1 px-5 rounded'>Numbers do not match</p>)
            } else {
                setDisplayError(<p className='mt-6 bg-red-600 text-white py-1 px-5 rounded'>An error occurred</p>)
            }
        }
    }

  return (
    <form ref={formRef} className='relative flex flex-col items-center justify-center bg-[#1c1a1a] px-6 py-10 gap-2 rounded-2xl z-2 border-2 border-gray-600'>
      <h4 className='relative text-gray-500 font-mono leading-6 mb-6 lg:text-xl'>Not signed in yet? <br />----SignIn now----</h4>
      <input value={number} onChange={(e) => handleNumber(e)} maxLength={10} minLength={10} onKeyDown={(e) => handleKeyDown(e)} type="tel" placeholder='+91 : Enter your number' className='border-2 border-black bg-white py-1 px-4 rounded-2xl lg:w-[20vw]' />
      <input maxLength={10} minLength={10} value={confirmNumber} onChange={(e) => handleConfirmNumber(e)} onKeyDown={(e) => handleConfirmKeyDown(e)} type="tel" placeholder='+91 : Confirm your number' className='border-2 border-black bg-white py-1 px-4 rounded-2xl lg:w-[20vw]' />
      <button onClick={(e) => handleSubmit(e)} className='mt-4 text-white bg-black font-semibold py-2 px-5 rounded-full hover:scale-110 active:scale-95'>Submit</button>
      {displayError}
    </form>
  )
}

export default LoginNumber