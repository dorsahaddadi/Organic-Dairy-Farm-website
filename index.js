const wishlistBoxes = document.querySelectorAll(".add-to-wishlist")
const comparingBoxes = document.querySelectorAll(".comparing-icon")
const helpBtn = document.querySelector(".help-btn")
const helpBox = document.querySelector(".help-center")
const closeBtn = document.querySelector("#close-btn")
const defaultBtn = document.querySelector(".default-settings")
const zoomIn = document.querySelector("#zoom-in")
const zoomOut = document.querySelector("#zoom-out")
const fontIncrease = document.querySelector("#font-plus")
const fontDecrease = document.querySelector("#font-minus")


let helpVisible = true
let zoomLevel = 1
let fontLevel = 16


// Event
for (const wishlistBox of wishlistBoxes) {
    const wishlistIcon = wishlistBox.querySelector(".add-to-wishlist svg")
    const wishlistText = wishlistBox.querySelector(".add-to-wishlist span")

    wishlistIcon.addEventListener("mouseover", () => {
        wishlistText.style.visibility = "visible"
    })

    wishlistIcon.addEventListener("mouseout", () => {
        wishlistText.style.visibility = "hidden"
    })
}

for (const comparingBox of comparingBoxes) {
    const comparingIcon = comparingBox.querySelector(" i")
    const comparingText = comparingBox.querySelector(" span")

    comparingIcon.addEventListener("mouseover", () => {
        comparingText.style.visibility = "visible"
    })

    comparingIcon.addEventListener("mouseout", () => {
        comparingText.style.visibility = "hidden"
    })
}


helpBtn.addEventListener("click", showHelpCenter)
closeBtn.addEventListener("click", hideHelpCenter)


zoomIn.addEventListener("click", () => {
    zoomLevel += 0.1
    document.body.style.zoom = zoomLevel
})
zoomOut.addEventListener("click", () => {
    zoomLevel -= 0.1
    document.body.style.zoom = zoomLevel
})


fontIncrease.addEventListener("click", () => {
    fontLevel += 2
    document.body.style.fontSize = `${fontLevel}px`
})
fontDecrease.addEventListener("click", () => {
    fontLevel -= 2
    document.body.style.fontSize = `${fontLevel}px`
})


defaultBtn.addEventListener("click", () => {
    zoomLevel = 1
    fontLevel = 16
    document.body.style.zoom = zoomLevel
    document.body.style.fontSize = `${fontLevel}px`
})

// Function
function showHelpCenter() {
    if (helpVisible) {
        helpBox.style.transform = "translate(0,-50%)"
        helpVisible = false
    }
    else {
        helpBox.style.transform = "translate(-100%,-50%)"
        helpVisible = true

    }
}

function hideHelpCenter() {
    helpBox.style.transform = "translate(-100%,-50%)"
}


// codes for controlling carousel
const currentIndex = 0
const visibleItems = 5
const prev = document.querySelector("#prev-btn")
const next = document.querySelector("#next-btn")
const carousel = document.querySelector(".products-carousel")
const products = document.querySelectorAll(".carousel-item")
const totalItems = products.length
const itemWidth = products[0].offsetWidth + 16

prev.addEventListener("click", prevSlide)
next.addEventListener("click", nextSlide)

function nextSlide() {
    if (currentIndex < totalItems - visibleItems) {
        currentIndex++
    } else {
        currentIndex = 0
    }
    updateCarousel()
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--
    } else {
        currentIndex = totalItems - visibleItems
    }
    updateCarousel()
}

function updateCarousel() {
    carousel.style.transform = `translateX(-${currentIndex * itemWidth}px)`
}