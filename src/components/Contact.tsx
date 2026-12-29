import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    contactTimeline.fromTo(
      ".contact-section h3",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    contactTimeline.fromTo(
      ".contact-box",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );

    return () => {
      contactTimeline.kill();
    };
  }, []);

  const socialLinks = [
    { label: "Portfolio", href: config.contact.website },
    { label: "Github", href: config.contact.github },
    { label: "Linkedin", href: config.contact.linkedin },
    { label: "Twitter", href: config.contact.twitter },
    { label: "Facebook", href: config.contact.facebook },
    { label: "Instagram", href: config.contact.instagram },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>{config.developer.fullName}</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              {config.contact.email ? (
                <a href={`mailto:${config.contact.email}`} data-cursor="disable">
                  {config.contact.email}
                </a>
              ) : (
                <span>Available upon request</span>
              )}
            </p>
            <h4>Location</h4>
            <p>
              <span>{config.social.location}</span>
            </p>
            <h4>Education</h4>
            <p>
              <span>{config.social.education}</span>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {socialLinks.length > 0 ? (
              socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="disable"
                  className="contact-social"
                >
                  {item.label} <MdArrowOutward />
                </a>
              ))
            ) : (
              <p>
                <span>Open to collaboration — social links coming soon</span>
              </p>
            )}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{config.developer.fullName}</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
