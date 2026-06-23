import React from 'react'
import './Skills.css'
 import {
  TbDeviceDesktopCode,
  TbServerCog,
  TbPalette
  
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaFigma,
  
} from "react-icons/tb";
import {
  FaFigma
} from 'react-icons/fa'

function Skills() {

  const skills = [
    { name: "Front End", icon: <TbDeviceDesktopCode />, color: "white" , bg : '#7b549d' },
    { name: "Back End", icon: <TbServerCog />, color: "white"  , bg : '#7b549d' },
    { name: "Graphic Design", icon: <TbPalette />, color: "white"   , bg : '#7b549d'},
    // { name: "HTML5", icon: <FaHtml5 />, color: "#e34c26" },
    // { name: "CSS3", icon: <FaCss3Alt />, color: "#264de4" },
    // { name: "Java script", icon: <FaJs />, color: "#facc15" },
    { name: "UI/UX", icon: <FaFigma />, color: "white"   , bg : '#7b549d' },
   
  ];
  return (
    <>
  
    <section id="skills" className="skills-section" id='skills'>
      <div className="container">
        <h2 className="section-title">المهارات</h2>
        <p className="section-p">
            أمتلك خبرة في تطوير الويب والتصميم الجرافيكي وأسعى دائمًا إلى بناء حلول رقمية تجمع بين الأداء المتميز والتصميم الإبداعي.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card glass-panel" key={index}>
              <div
                className="skill-icon"
                style={{ color: skill.color , backgroundColor : skill.bg }}
              >
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  

    </>
  )
};


export default Skills;