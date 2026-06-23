import React from 'react'
import '../topBar/Top.css'
function TopNav() {
  return (
    <div><div class="top-bar" id="topBar">
        <div class="container">
            <div class="top-bar-inner">
                <div class="top-bar-contact">
                    <a href="mailto:esraa.alshalabi217@gmail.com" class="top-bar-item"><i class="fas fa-envelope"></i><span class="top-bar-text">esraa.alshalabi217@gmail.com</span></a>
                    <a href="tel:+963949741301" class="top-bar-item"><i class="fas fa-phone-alt"></i><span class="top-bar-text">+963949741301</span></a>
                </div>
                <div class="top-bar-links">
                    <a href="#" class="top-bar-item"><i class="fas fa-cog"></i><span class="top-bar-text">لوحة التحكم</span></a>
                    <a href="#skills" class="top-bar-item"><i class="fas fa-toolbox"></i><span class="top-bar-text">المهارات</span></a>
                    <a href="#projects" class="top-bar-item"><i class="fas fa-play-circle"></i><span class="top-bar-text">الفيديوهات</span></a>
                    
                    <a href="#contact" class="top-bar-item"><i class="fas fa-paper-plane"></i><span class="top-bar-text">تواصل معنا</span></a>
                </div>
            </div>
        </div>
    </div>


    </div>
  )
}

export default TopNav