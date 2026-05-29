import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import Navbar from './components/Section1/Navbar'
import Page1Content from './components/Section1/Page1Content'

const App = () => {

const users = [
  {
    img: "https://images.unsplash.com/photo-1768310512589-5925669f1784?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyOHx8fGVufDB8fHx8fA%3D%3D",
    intro: "The service was excellent and I felt truly valued.",
    tag: "Satisfied"
  },
  {
    img: "https://images.unsplash.com/photo-1765706729877-cf69f724921b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMjV8fHxlbnwwfHx8fHw%3D",
    intro: "Great experience overall, I would recommend this to others.",
    tag: "Happy"
  },
  {
    img: "https://images.unsplash.com/photo-1765840138769-a4c229d7f190?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMjh8fHxlbnwwfHx8fHw%3D",
    intro: "Everything was smooth and professional.",
    tag: "Impressed"
  }
];

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
