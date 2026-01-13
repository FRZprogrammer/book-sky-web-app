// Select elements
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

// Show Popup
addpopupbutton.addEventListener("click", function () {
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
})

// Hide Popup (Cancel Button)
var cancelpopup = document.getElementById("cancel-popup")
cancelpopup.addEventListener("click", function (event) {
    event.preventDefault()
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})

// Add Book Logic
var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var booktitleinput = document.getElementById("book-title-input")
var bookauthorinput = document.getElementById("book-author-input")
var bookdescriptioninput = document.getElementById("book-description-input")

addbook.addEventListener("click", function (event) {
    event.preventDefault()

    // Check if inputs are empty
    if(booktitleinput.value === "" || bookauthorinput.value === "") {
        alert("Please fill in the title and author!");
        return;
    }

    var div = document.createElement("div")
    div.setAttribute("class", "book-container")

    div.innerHTML = `
        <h2>${booktitleinput.value}</h2>
        <h5>${bookauthorinput.value}</h5>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deleteBook(event)">Delete</button>
    `

    container.appendChild(div)

    // Clear and Close
    booktitleinput.value = ""
    bookauthorinput.value = ""
    bookdescriptioninput.value = ""
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})

// Delete Book Function
function deleteBook(event) {
    event.target.parentElement.remove()
}