/* eslint-disable react/prop-types */
import {} from 'react'

const Section = ({ className, title, children }) => {
  return (
    <section className={className}>
        <h1 className='title'>{title}</h1>
        {children}
    </section>
  )
}

export default Section;