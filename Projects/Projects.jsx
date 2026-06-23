import React from "react";
import "../Projects/Projects.css";
import {  FaPlay } from "react-icons/fa";
import { useState } from "react";
import project1 from "../../assets/images/personal.png";
import project2 from "../../assets/images/store.png";
import project3 from "../../assets/images/learn.png";
import project4 from "../../assets/images/dashboard.png";
import project5 from "../../assets/images/rest.png";
import project6 from "../../assets/images/lms.png";
import project7 from "../../assets/images/comp.png";
import project8 from "../../assets/images/prayer.png";
import project9 from "../../assets/images/wather.png";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "موقع شخصي",
      image: project1,
      video: "https://player.vimeo.com/video/1202851495",
      description: "موقع شخصي بااستخدام لغة Html , Css",
      technologies: ["Html", "css"],
    },

    {
      id: 2,
      title: "متجر الكتروني",
      image: project2,
      video: "https://player.vimeo.com/video/1202852300",
      description: "متجر الكتروني بااستخدام لغة Html , Css , Bootstrap",
      technologies: ["Html", "css", "Bootstrap"],
    },

    {
      id: 3,
      title: "موقع تعليمي",
      image: project3,
      video: "https://player.vimeo.com/video/1202853404",
      description: "موقع مطعم بااستخدام لغة Html , Css ",
      technologies: ["Html", "css"],
    },

    {
      id: 4,
      title: "مشروع لوحة تحكم",
      image: project4,
      video: "https://player.vimeo.com/video/1202852304",
      description: "مشروع لوحة تحكم بااستخدام لغة Html , Css , Bootstrap",
      technologies: ["Html", "css", "Bootstrap"],
    },

    {
      id: 5,
      title: "موقع مطعم",
      image: project5,
      video: "https://player.vimeo.com/video/1202852783",
      description: "موقع مطعم بااستخدام لغة Html , Css , Bootstrap",
      technologies: ["Html", "css", "Bootstrap"],
    },

    {
      id: 6,
      title: "موقع مدرسة الكترونية",
      image: project6,
      video: "https://player.vimeo.com/video/1202852733",
      description:
        "موقع مدرسة الكترونية بااستخدام لغة Html , Css , Tailwind Css",
      technologies: ["Html", "css", "Tailwind Css"],
    },

    {
      id: 7,
      title: "موقع شركة عقارية",
      image: project7,
      video: "https://player.vimeo.com/video/1202852301",
      description: "موقع شركة عقارية بااستخدام لغة Html , Css , Sass",
      technologies: ["Html", "css", "Sass"],
    },

    {
      id: 8,
      title: "موقع مواقيت الصلاة",
      image: project8,
      video: "https://player.vimeo.com/video/1202852303",
      description: "موقع مواقيت الصلاة بااستخدام لغة Html , Css , Js , React",
      technologies: ["Html", "css", "Js", "React"],
    },

    {
      id: 9,
      title: "موقع الطقس",
      image: project9,
      video: "https://player.vimeo.com/video/1202853690",
      description: "موقع الطقس بااستخدام لغة Html , Css , Js , React",
      technologies: ["Html", "css", "Js", "React"],
    },
  ];

  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <>
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">معرض أعمالي</h2>
          <p>معرض أعمالي يعرض أفضل مشاريعي التي تعكس مهاراتي وإبداعي</p>

          <div className="projects-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <img className="pro-img" src={project.image} alt={project.title} width={200} />

                <button
                  className="play-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                >
                  <FaPlay/>
                </button>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedProject && (
          <div
            className="project-modal"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="vid-wrapper">
                <iframe
                src={selectedProject.video}
                width="848"
                height="480"
                frameborder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                title="✨__ من أعمال الطالبة المبدعة_ إسراء الشلبي  (مشروع المتجر الالكتروني)__--_-- ضمن مشاركتها في __[[_دبلوم_تطوير_المواقع](https___w"
              ></iframe>
              </div>

              <h3>{selectedProject.title}</h3>

              <p>{selectedProject.description}</p>

              <div className="tech-stack">
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
      
    </>
  );
}

export default Projects;
