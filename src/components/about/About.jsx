import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
      <div className='about'>
          <div className='about-left'>
              <img src={about_img} alt="" className='about-img'/>
              <img src={play_icon} alt="" className='play-icon' onClick={() => {
                  setPlayState(true)}}/>
          </div>
          <div className='about-right'>
              <h3>About Unversity</h3>
              <h2>Nurturing Tomorow's Leaders Today</h2>
              <p>Embark on a transformative educational journey with our
                  unversity's comprehensive education programs. Our cutting-edge
                  cirriculum is designed to empower students with knowledge, skills and
                  experinces needed to excel in the dynamic field of education</p>
              <p>With focus on innovation, hands on learning, and personalized mentorship,
                  our programs prepare aspiring educator to make a meaningful impact on classroom,
                  school, and communities.
              </p>
              <p>Whether you aspire to become a teacher, administrator, conselor or educational 
                  leaders, our diverse range of program offers the prefect pathway to achieve
                  your goal and unloack your full potential in shaping the future of education.
              </p>
          </div>
      
    </div>
  )
}

export default About
