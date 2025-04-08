import  { useState } from 'react'

const RadioBtn = () => {
    const [alertSensitivity, setAlertSensitivity] = useState("immediate");
  return (
    <div>
        <p className="flex items-center space-x-2">
            <input
              type="radio"
              name="alert"
              value="immediate"
              checked={alertSensitivity === "immediate"}
              onChange={() => setAlertSensitivity("immediate")}
            className="w-6 h-6 accent-[#3C2998]"
            />
            <span className='text-sm'>Immediate alert</span>
          </p>
    </div>
  )
}

export default RadioBtn
