const quoteInput = document.getElementById("quoteInput");
const saveQuoteBtn = document.getElementById("saveQuoteBtn");
const clearQuoteBtn = document.getElementById("clearQuoteBtn");
const quoteDisplay = document.getElementById("quoteDisplay");

let favoriteQuote = localStorage.getItem("favoriteQuote");

if (favoriteQuote === null) {
    quoteDisplay.textContent = "No quote saved yet."
} else {
    quoteDisplay.textContent = favoriteQuote
    quoteInput.value = favoriteQuote
}

saveQuoteBtn.addEventListener("click", () => {
    favoriteQuote = quoteInput.value
    localStorage.setItem("favoriteQuote", favoriteQuote)
    quoteDisplay.textContent = favoriteQuote

})

clearQuoteBtn.addEventListener("click", () => {
    localStorage.removeItem("favoriteQuote")
    quoteInput.value = ""
    quoteDisplay.textContent = "No quote saved yet."
    alert("Cleared Local Storage")
})