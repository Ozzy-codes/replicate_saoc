import { createSignal } from "solid-js"
import style from "../styles/Modal.module.css"

function Modal(props) {
  const [disablePreviousBtn, setdisablePreviousBtn] = createSignal(false)
  const [disableNextBtn, setdisableNextBtn] = createSignal(false)
  console.log(props.listOfImgs)

  return (
    <div class={style.modal}>
      <div onClick={() => props.onClose()} class={style.background}>
        <span class={style.img_index}>
          {props.imgIndex + 1} of {props.listOfImgs?.length}
        </span>
        <button
          class={style.x}
          onClick={() => props.onClose()}>
          Big X
        </button>
        <button
          disabled={disablePreviousBtn()}
          class={`${style.btn} ${style.previousButton} ${(disablePreviousBtn() ? "opacity-20" : "")}`}
          onClick={() => props.previousImg()}>
          Arrow Left
        </button>
        <button
          disabled={disableNextBtn()}
          class={`${style.btn} ${style.nextButton} ${(disableNextBtn() ? "opacity-20" : "")}`}
          onClick={props.nextImg}>
          Arrow Right
        </button>
        <button
          id="nextButton"
          disabled={disableNextBtn()}
          onClick={() => props.nextImg()}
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
