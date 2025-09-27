var btnGenerator = document.querySelector("#btn-generate")
var catImg = document.querySelector("#cat-img")
var catFact = document.querySelector("#cat-fact")

btnGenerator.addEventListener("click", async () => {
    try {
        const imgRes = await axios.get("https://randomfox.ca/floof/")
        const foxImage = imgRes.data.image   
        const factRes = await axios.get("https://catfact.ninja/fact")
        const factData = factRes.data.fact  

        catImg.setAttribute("src", foxImage)
        catFact.innerHTML = factData
    } catch (error) {
        console.error("Error fetching data:", error)
        catFact.innerHTML = "Failed to load data!"
    }
})