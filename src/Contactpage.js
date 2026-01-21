import React from 'react'
import'./Contactpage.css'

const Contactpage = () => {
  return (
    <section id="contact" className="contapage">
    <div className='contapage'>

      <div className='information'>

        <div className='cform'>
          <h2>Let's talk</h2>
          <div className="contact-info">
            <p>
              500 Terry Francine St.<br />
              Hyd, 500045<br />
              Mbl: +91 8498826703<br />
              myedits@mysite.com
            </p>
          </div>
          <form>
          <input type="text" placeholder="First Name *" required />
          <input type="text" placeholder="Last Name *" required />
          <input type="email" placeholder="Email *" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Message"></textarea>
          <label className="checkbox">
            <input type="checkbox" />
            Yes, subscribe me to your newsletter.
          </label>
          <button type="submit">Send</button>
        </form>
        </div>
      </div>
      <div className='cright'>

        
      </div>
      
    </div>
    </section>
  )
}

export default Contactpage
