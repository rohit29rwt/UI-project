import React from 'react'
import { ArrowRight } from 'lucide-react'
import RightCardContent from './RightCardContent'
const RightCard = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
      <img className='h-full w-full object-cover' src={props.img} />
      <RightCardContent idx={props.idx} tag={props.tag} intro={props.intro}/>
    </div>
  )
}

export default RightCard
