const btn = document.querySelector(".create");
const img = document.getElementById("dogImage");

btn.addEventListener("click", function () {

    fetch("https://dog.ceo/api/breeds/image/random")
        .then(response => response.json())
        .then(data => {
            img.src = data.message;
        });
    
});