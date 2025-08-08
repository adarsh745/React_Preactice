import React from 'react'
import TimePicker from 'react-time-picker'

export default function Music() {
    const [value, onChange] = useState('10:00');

  return (
    <div>
        <div>
          Hii
      <TimePicker onChange={onChange} value={value} />
    </div>
      
    </div>
  )
}
