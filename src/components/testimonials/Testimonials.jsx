import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

    const silder = useRef();
    var tx = 0;

    const sildeForward = () => {
        if (tx > -50) {
            tx -= 25;
        }
        silder.current.style.transform = `translateX(${tx}%)`;
    }
    const sildeBackword = () => {
                if (tx < 0) {
                  tx += 25;
                }
                silder.current.style.transform = `translateX(${tx}%)`;
    }
  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={sildeForward}/>
          <img src={back_icon} alt="" className='back-btn' onClick={sildeBackword}/>
          <div className="silder">
              <ul ref={silder}>
                  <li>
                      <div className="silde">
                          <div className="user-info">
                              <img src={user_1} alt="" />
                              <div>
                                  <h3>William Jackson 1</h3>
                                  <span>Edusity</span>
                              </div>
                              </div>
                              <p>Choosing to pursue my degree at Edusity was one of the best 
                                  decisions I'v ever made. The supportive cummunity, state of art facilities
                                  and commitment to academic excellence truly exceeded my expectations.
                              </p>
                          </div>
                  </li>
                  <li>
                      <div className="silde">
                          <div className="user-info">
                              <img src={user_2} alt="" />
                              <div>
                                  <h3>William Jackson 2</h3>
                                  <span>Edusity</span>
                              </div>
                              </div>
                              <p>Choosing to pursue my degree at Edusity was one of the best 
                                  decisions I'v ever made. The supportive cummunity, state of art facilities
                                  and commitment to academic excellence truly exceeded my expectations.
                              </p>
                          </div>
                  </li>
                  <li>
                      <div className="silde">
                          <div className="user-info">
                              <img src={user_3} alt="" />
                              <div>
                                  <h3>William Jackson 3</h3>
                                  <span>Edusity</span>
                              </div>
                              </div>
                              <p>Choosing to pursue my degree at Edusity was one of the best 
                                  decisions I'v ever made. The supportive cummunity, state of art facilities
                                  and commitment to academic excellence truly exceeded my expectations.
                              </p>
                          </div>
                  </li>
                  <li>
                      <div className="silde">
                          <div className="user-info">
                              <img src={user_4} alt="" />
                              <div>
                                  <h3>William Jackson 4</h3>
                                  <span>Edusity</span>
                              </div>
                              </div>
                              <p>Choosing to pursue my degree at Edusity was one of the best 
                                  decisions I'v ever made. The supportive cummunity, state of art facilities
                                  and commitment to academic excellence truly exceeded my expectations.
                              </p>
                          </div>
                  </li>
              </ul>
          </div>
    </div>
  )
}

export default Testimonials
