import React from 'react'
import {navLinks} from '../../../data/links'
import "./NavBarStyle.css"

function NavBar() {
  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-body-tertiary cus-navbar" >
  <div className="container nav-nav">
    <a className="navbar-brand" href="/">
      <img src="logo.png" alt="logo" width="50" />
      <span>إسراء الشلبي</span>
    </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        
        {
            navLinks.map((link)=> {
                return (
                    <li key={link.id} className="nav-item">
          <a className="nav-link active" aria-current="page" href={link.link}>{link.title}</a>
        </li>
                )
            })
        }
        
        
       
       
        
       
      </ul>

      <div class="nav-social">
                        <a href="https://www.facebook.com/Esraa Dev" target="_blank" rel="noopener noreferrer" title="فيسبوك" aria-label="فيسبوك"><i class="fab fa-facebook-f"></i></a>  
                        
                                              
                         <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="انستغرام" aria-label="انستغرام"><i class="fab fa-instagram"></i></a>                    
                         <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" title="لينكد إن" aria-label="لينكد إن"><i class="fab fa-linkedin-in"></i></a>                       
                          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="اكس" aria-label="اكس"><i class="fab fa-twitter"></i></a>                    
                        <a href="https://whatsapp.com/" target="_blank" rel="noopener noreferrer" title="واتساب" aria-label="واتساب"><i class="fab fa-whatsapp"></i></a>                   
        </div>
      {/* <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="ابحث هنا" aria-label="Search"/>
        <button className=" btn-p" type="submit">ابحث </button>
      </form> */}
    </div>
  </div>
</nav>
    </div>
  )
}

export default NavBar