// 1. Get the element by its ID
const myElement = document.getElementById("myElement");

// 2. Add a click event listener
myElement.addEventListener("click", function () {
    // 3. Toggle the 'has-border' class
    this.classList.toggle("has-border");
});
