import React from 'react'
import Ai03 from '@/components/ai-03'
import Ai04 from '@/components/ai-04'

const ChatPage = () => {
  return (
    <div className='min-h-screen w-full items-center justify-center overflow-hidden rounded-2xl pt-10 max-sm:px-1'>
      <div className='flex items-center justify-center'>
        <Ai03 />
      </div>

      <div className='mt-10'>
        <Ai04/>
      </div>
    </div>
  )
}

export default ChatPage