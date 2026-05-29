import React from 'react'
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-10 w-10 flex justify-center text-2xl items-center font-semibold'>{props.idx+1}</h2>
        <div>
          <p className='text-lg leading-normal text-white mb-10'>{props.intro}</p>
          <div className='flex items-center justify-between'>
            <button className='bg-blue-600 text-white rounded-full font-semibold px-8 py-2'>{props.tag}</button>
            <button className='bg-blue-600 text-white rounded-full font-semibold px-2 py-1  flex-col items-center justify-center'><ArrowRight /></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
