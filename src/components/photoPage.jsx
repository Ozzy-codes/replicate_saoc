import { createSignal, Show, } from "solid-js"
import style from "../styles/photoPage.module.css"
import Modal from "./Modal";

// TODO: properly display the photo modal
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
    setShowModal(false)
  }

  const imgArray = library()
  const imgList1 = []
  const imgList2 = []

  const handleClick = (index) => {
    console.log("I'm clicked!")
    findImgIndex(index)
  }

  for (let index = 0; index < imgArray?.length; index++) {
    const { width, height, url, alternativeText } = imgArray[index]
    if (index % 2 === 0) {
      imgList1.push(
        <button
          class={style.button}
          key={index}
          onClick={() => handleClick(index)}
        >
          <img
            src={`${import.meta.env.PUBLIC_STRAPI_URL}${url}`}
            alt={alternativeText}
            width={width}
            height={height}
            class={style.img}
          />
        </button>
      )
    } else {
      imgList2.push(
        <button
          class={style.button}
          key={index}
          onClick={() => handleClick(index)}
        >
          <img
            src={`${import.meta.env.PUBLIC_STRAPI_URL}${url}`}
            alt={alternativeText}
            width={width}
            height={height}
            class={style.img}
          />
        </button>
      )
    }
  }
  return (
    <div>
      <div class="p-4 bg-white ">
        <div class={style.column_container}>
          <div class={style.column}>
            {imgList1}
          </div>
          <div class={style.column}>
            {imgList2}
          </div>
        </div>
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
