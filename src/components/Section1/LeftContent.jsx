import React from 'react'
import Text from './Text'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
      <div className='flex flex-col justify-between h-full w-1/3'>
        <Text />
        <Arrow />
      </div>
  )
}

export default LeftContent
