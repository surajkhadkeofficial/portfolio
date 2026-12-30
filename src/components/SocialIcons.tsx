import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";
import { config } from "../config";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      const getRect = () => elem.getBoundingClientRect();
      let rect = getRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = mouseX;
      let currentY = mouseY;
      let rafId = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        rafId = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        rect = getRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      rafId = requestAnimationFrame(updatePosition);

      cleanups.push(() => {
        document.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(rafId);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const items = [
    { href: config.contact.github, label: "GitHub", icon: <FaGithub />, external: true },
    { href: config.contact.linkedin, label: "LinkedIn", icon: <FaLinkedinIn />, external: true },
    { href: config.contact.twitter, label: "X / Twitter", icon: <FaXTwitter />, external: true },
    { href: config.contact.instagram, label: "Instagram", icon: <FaInstagram />, external: true },
    {
      href: config.contact.email ? `mailto:${config.contact.email}` : "",
      label: "Email",
      icon: <FaEnvelope />,
      external: false,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {items.map((item) => (
          <span key={item.label}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              title={item.label === "Email" ? config.contact.email : item.label}
            >
              {item.icon}
            </a>
          </span>
        ))}
      </div>
      {config.contact.resume ? (
        <a
          className="resume-button"
          href={config.contact.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          <HoverLinks text="RESUME" />
          <span>
            <TbNotes />
          </span>
        </a>
      ) : (
        <a className="resume-button" href="#contact">
          <HoverLinks text="CONNECT" />
          <span>
            <TbNotes />
          </span>
        </a>
      )}
    </div>
  );
};

export default SocialIcons;
