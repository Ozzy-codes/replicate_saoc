import style from "../styles/hamburger.module.css"

function HamburgerMenu(props) {

  const handleClick = () => {
    document.body.classList.toggle(style.overflow_hidden)
    props.setIsOpen((prev) => !prev)
  }

  return (
    <div class={style.button} onclick={handleClick} role="button">
      <span class={`${style.bar_base} ${style.bar_x} ${(props.isOpen ? style.bar_top_rotate : style.bar_top)}`}>
        &nbsp;
      </span>
      <span class={`${style.bar_base} ${(props.isOpen ? style.bg_transparent : style.bg_white)}`} >
        &nbsp;
      </span>
      <span class={`${style.bar_base} ${style.bar_x} ${(props.isOpen ? style.bar_bottom_rotate : style.bar_bottom)}`}>
        &nbsp;
      </span>
    </div>
  )
}
export default HamburgerMenu
