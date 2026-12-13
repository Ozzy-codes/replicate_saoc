import { createSignal, For, Show } from "solid-js"
import style from "../styles/photoPage.module.css"
import Modal from "./Modal";

const PhotoPage = (props) => {
  const [showModal, setShowModal] = createSignal(false)
  const [imgIndex, setImgIndex] = createSignal(0)
  const [library, setLibrary] = createSignal([])

  props.library_trim ? setLibrary(props.library_trim) : ""
  const findImgIndex = (index) => {
    console.log("findImgIndex triggered")
    setImgIndex(index)
    setShowModal(true)
  }
  const incrementIndex = () => {
    setImgIndex(prev => prev + 1)
  }
  const decrementIndex = () => {
    setImgIndex(prev => prev - 1)
  }
  const handleClose = () => {
    console.log("close activated")
    setShowModal(false)
  }

  const handleClick = (index) => {
    findImgIndex(index)
  }

  return (
    <div>
      <div class={style.gallery}>
        <For each={library()}>
          {({ width, height, url, alternativeText }, index) => (
            <button
              class={style.button}
              onClick={() => handleClick(index())}
            >
              <img
                src={`${import.meta.env.PUBLIC_STRAPI_URL}${url}`}
                alt={alternativeText}
                width={width}
                height={height}
                loading="lazy"
                class={style.img}
              />
            </button>
          )}
        </For>
      </div>
      <Show when={showModal()}>
        <Modal
          imgIndex={imgIndex()}
          nextImg={incrementIndex}
          previousImg={decrementIndex}
          onClose={handleClose}
          listOfImgs={library()}
        />
      </Show>
    </div>
  )
}
export default PhotoPage
