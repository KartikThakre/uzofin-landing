// Responsive navigation with mobile menu, dropdown panels, and sticky release behavior.
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import useDismiss from "../../hooks/useDismiss";
import { dropdowns } from "../../data/navigation";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
import dropdownArrow from "../../assets/nav-chevron.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState("");
  const [released, setReleased] = useState(false);
  const navbar = useRef(null);
  // Close both the mobile menu and currently open dropdown.
  const closeMenu = useCallback(() => {
    setOpen(false);
    setDropdown("");
  }, []);
  useDismiss(navbar, closeMenu);

  useEffect(() => {
    const header = navbar.current;
    const marker = document.querySelector(".hero-partners > p");
    if (!header || !marker) return undefined;

    const updateStickyState = () => {
      const shouldRelease =
        marker.getBoundingClientRect().bottom <= header.offsetHeight;
      setReleased((current) =>
        current === shouldRelease ? current : shouldRelease,
      );
    };

    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);
    updateStickyState();
    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, []);

  return (
    <header
      ref={navbar}
      className={released ? "navbar navbar--released" : "navbar"}>
      <div className="nav-inner">
        <Logo />
        <button
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-links--open" : "nav-links"}>
          <a href="#suite" onClick={closeMenu} aria-current="page">
            AI Banking
          </a>
          {dropdowns.map(({ label, links }) => (
            <div className="nav-dropdown" key={label}>
              <button
                aria-expanded={dropdown === label}
                onClick={() => setDropdown((value) => (value === label ? "" : label))}>
                {label}{" "}
                <img className="nav-dropdown__icon" src={dropdownArrow} alt="" />
              </button>
              {dropdown === label && (
                <div className="dropdown-panel">
                  {links.map(([text, href]) => (
                    <a href={href} onClick={closeMenu} key={text}>{text}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="#footer" onClick={closeMenu}>
            Support
          </a>
          <div className="mobile-cta">
            <Button onClick={closeMenu}>Start Building</Button>
          </div>
        </nav>
        <div className="desktop-cta">
          <Button>Start Building</Button>
        </div>
      </div>
    </header>
  );
}
