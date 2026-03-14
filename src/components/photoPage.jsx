import { createSignal, createResource, } from "solid-js"

const url = `${import.meta.env.STRAPI_URL}/api/gallery-photos?populate=*`

const fetchOptions = {
  headers: {
    'Authorization': `Bearer ${import.meta.env.API_TOKEN}`,
  }
};

async function fetchPictures() {
  try {
    const response = await fetch(url, fetchOptions);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result.data[0].library);
    return result
  } catch (error) {
    console.error(error.message);
  }
}

const PhotoPage = () => {
  const [showModal, setShowModal] = createSignal(false)
  const [imgIndex, setImgIndex] = createSignal(-1)
  const [data] = createResource(fetchPictures)
  const Library = data.latest && data().data[0].library

  // useEffect(() => {
  //   window.scrollTo(0, 0)
  // }, [])

  const findImgIndex = (index) => {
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

  // const modal = (
  //   <Modal
  //     imgIndex={imgIndex}
  //     nextImg={incrementIndex}
  //     previousImg={decrementIndex}
  //     onClose={handleClose}
  //     listOfImgs={testImgs}
  //   />
  // )
  const imgArray = Library
  const imgList1 = []
  const imgList2 = []

  const handleClick = (index) => {
    findImgIndex(index)
  }

  for (let index = 0; index < imgArray?.length; index++) {
    const { width, height, url, alternativeText } = imgArray[index]
    if (index % 2 === 0) {
      imgList1.push(
        <button
          class="relative "
          key={index}
          onClick={() => handleClick(index)}
        >
          <img
            src={`${import.meta.env.STRAPI_URL}${url}`}
            alt={alternativeText}
            onLoad={setLoadTrue}
            width={width}
            height={height}
            class="w-full"
          />
          loadingContent
        </button>
      )
    } else {
      imgList2.push(
        <button
          class="relative "
          key={index}
          onClick={() => handleClick(index)}
        >
          <img
            src={`${import.meta.env.STRAPI_URL}${url}`}
            alt={alternativeText}
            onLoad={setLoadTrue}
            width={width}
            height={height}
            class="w-full"
          />
          loadingContent
        </button>
      )
    }
  }
  return (
    <div>
      <div class="p-4 bg-white ">
        <div class="flex gap-1.5 justify-between">
          <div class="flex gap-1.5 flex-col w-full ">
            {imgList1}
          </div>
          <div class="flex gap-1.5 flex-col w-full ">
            {imgList2}
          </div>
        </div>
      </div>
      {showModal && <div>modal</div>}
    </div>
  )
}
export default PhotoPage
