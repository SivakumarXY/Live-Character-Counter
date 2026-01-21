const mystory = document.getElementById("story")
const count = document.getElementById("count");

mystory.addEventListener("input", () => {
    count.textContent = mystory.value.length;


});

