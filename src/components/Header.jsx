import { createSignal, onCleanup, onMount } from "solid-js"
import Navigation from "./Navigation.jsx"
import HamburgerMenu from "../components/HamburgerMenu.jsx"
import style from "../styles/header.module.css"
import hamburgerStyle from "../styles/hamburger.module.css"

// Keep in sync with the desktop media query in header.module.css
const DESKTOP_QUERY = "(min-width: 1033px)"

function Header() {
  const [isOpen, setIsOpen] = createSignal(false)
  let nav
  let div

  onMount(() => {
    // Mobile overlay menu starts below the header bar
    nav.style.setProperty("--header-height", `${div.clientHeight}px`)

    // Close the mobile menu if the window grows to desktop width,
    // so the page isn't left scroll-locked when it shrinks again
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleChange = (e) => {
      if (e.matches) {
        setIsOpen(false)
        document.body.classList.remove(hamburgerStyle.overflow_hidden)
      }
      nav.style.setProperty("--header-height", `${div.clientHeight}px`)
    }
    desktop.addEventListener("change", handleChange)
    onCleanup(() => desktop.removeEventListener("change", handleChange))
  })

  return (
    <header class={style.header}>
      <div class={style.div} ref={div}>
        <HamburgerMenu isOpen={isOpen()} setIsOpen={setIsOpen} />
        <h1 class={`title ${style.brand}`}>
          <span>Sage+Oak</span>
          <span>Cabin</span>
        </h1>
      </div>

      <nav class={`${style.nav} ${(isOpen() ? style.open : " ")}`} ref={nav}>
        <Navigation />
      </nav>
    </header>
  )
}
export default Header
