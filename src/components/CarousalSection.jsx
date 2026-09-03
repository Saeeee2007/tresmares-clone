import './CarousalSection.scss';
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


gsap.registerPlugin(ScrollTrigger);

const CarousalSection = ()=>{
    const heading = [
   "We join forces with",
   "Banco Santander to reach",
   "further"
];
    const sectionRef = useRef(null); //make an empty box

    useGSAP(()=>{
        //get the element from the box.
        const letters = sectionRef.current.querySelectorAll("h2 span");
        gsap.to(letters, {
                opacity: 1,
                stagger: 0.05,

        scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 40%",
        end: "top 10%",
        scrub: true,
    }
            }); 
    });

    return(
        <div>
        {/* put this HTML element's reference inside the box */}
        <section  ref={sectionRef} className='carousel-section'>
            <p>Our Expansion</p>
            <h2>
            {heading.map((line, lineIndex) => (
            <div key={lineIndex} >
            {line.split('').map((element, index) => (
  <span
    key={index}
    className={lineIndex === 1 && index < 15 ? "highlight" : ""}
  >
    {element}
  </span>
))}
    </div>
  ))}
</h2>
        </section> 
        </div>   
    );
};

export default CarousalSection;