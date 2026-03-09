import { createSignal, onMount } from "solid-js"
import Navigation from "./Navigation.jsx"
import HamburgerMenu from "../components/HamburgerMenu.jsx"
import style from "../styles/header.module.css"

function Header() {
  const [isOpen, setIsOpen] = createSignal(false)
  let nav
  let div

  onMount(() => {
    nav.style.paddingTop = `${div.clientHeight}px`
  })

  return (
    <header class={style.header}>
      <div class={style.div} ref={div}>
        <HamburgerMenu isOpen={isOpen()} setIsOpen={setIsOpen} />
        <h1 class="title md:text-[5rem] ">
          <span>
            Sage+Oak
          </span>
          <span class="pl-4 md:pl-8">
            Cabin
          </span>
        </h1>
      </div>

      <nav class={`${style.nav} ${(isOpen() ? style.open : " ")}`} ref={nav}>
        <Navigation />
      </nav>
    </header>
  )
}
export default Header
