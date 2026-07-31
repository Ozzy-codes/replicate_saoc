import { createEffect, createSignal } from "solid-js"
import style from "../styles/Modal.module.css"

function Modal(props) {
  const [disablePreviousBtn, setdisablePreviousBtn] = createSignal(false)
  const [disableNextBtn, setdisableNextBtn] = createSignal(false)
  const previousBtnOpacity = () => (disablePreviousBtn() ? `${style.btn} ${style.previousButton} ${style.opacity20}` : `${style.btn} ${style.previousButton}`)

  createEffect(() => {
    if (props.imgIndex < 1) {
      setdisablePreviousBtn(true)
    }
    else if (props.imgIndex < props.listOfImgs.length - 1) {
      setdisablePreviousBtn(false)
      setdisableNextBtn(false)
    }
    else {
      setdisableNextBtn(true)
    }
  })

  const handleBackgroundClose = (e) => {
    if (e.target !== e.currentTarget) return;
    props.onClose()
  }

  return (
    <div onClick={handleBackgroundClose} class={style.modal}>
      <button
        disabled={disablePreviousBtn()}
        class={previousBtnOpacity()}
        onClick={() => props.previousImg()}>
        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 320 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"></path></svg>
      </button>
      <button
        disabled={disableNextBtn()}
        class={`${style.btn} ${style.nextButton} ${(disableNextBtn() ? `${style.opacity20}` : "")}`}
        onClick={props.nextImg}>
        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 320 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"></path></svg>
      </button>
      <div class={style.img_container}>
        <span class={style.img_index}>
          {props.imgIndex + 1} of {props.listOfImgs?.length}
        </span>
        <button
          class={style.x}
          onClick={() => props.onClose()}>
          <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M289.94 256l95-95A24 24 0 00351 127l-95 95-95-95a24 24 0 00-34 34l95 95-95 95a24 24 0 1034 34l95-95 95 95a24 24 0 0034-34z"></path></svg>
        </button>
        <button
          id="modalButton"
          disabled={disableNextBtn()}
          onClick={() => {
            props.nextImg()
          }}
          class={
            (disableNextBtn() ? "" : "cursor-pointer")
          }>
          <img
            src={`${import.meta.env.PUBLIC_STRAPI_URL}${props.listOfImgs[props.imgIndex].url}`}
            alt={props.listOfImgs[props.imgIndex].alternativeText}
            width={props.listOfImgs[props.imgIndex].width}
            height={props.listOfImgs[props.imgIndex].height}
            class={style.img}
          />
        </button>
      </div>
    </div >
  )
}
export default Modal
