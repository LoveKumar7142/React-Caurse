import { useRef } from "react"
import "./Css/home.css"
import Contact from './Contact'

const Home = () => {
  const nextSectionRef = useRef(null);

  const handleScroll= () =>{
    nextSectionRef.current.scrollIntoView({behavior : "smooth"})
  }
  return (
    <>
      <div>
        <section className="topSection">
          <div className="frontImage">
            <img src="../../public/images/Daco_4332100.png" alt="Security" />
          </div>
          <div className="sideText">
            <h1>All Your Files in One Secure Location.</h1>
            <h2>We prioritize your privacy and data protection by implementing the highest standards of security, including end-to-end encryption, secure authentication, and continuous monitoring to ensure your information is always safe with us.</h2>
            <button className="start-btn min-w-[140px] max-w-fit px-6 py-2 text-white rounded-md" onClick={handleScroll}>
              Get Started
            </button>
          </div>
        </section>
        <section className="contact" ref={nextSectionRef}>
            <Contact />
        </section>
      </div>
    </>
  )
}

export default Home
