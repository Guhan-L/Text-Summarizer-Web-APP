let input = document.getElementById("inputText");
let wordCount = document.getElementById("wordCount");

input.addEventListener("input", () => {
    let words = input.value.trim().split(/\s+/);
    wordCount.innerText = "Word Count: " + (input.value.trim() === "" ? 0 : words.length);
});

function summarizeText() {
    let text = input.value;

    if (text.trim() === "") {
        document.getElementById("output").innerText = "Please enter text!";
        return;
    }

    document.getElementById("output").innerText = "Summarizing... ⏳";

    setTimeout(() => {
        let sentences = text.match(/[^\.!\?]+[\.!\?]+/g);

        if (!sentences) {
            document.getElementById("output").innerText = text;
            return;
        }

        let summaryCount = Math.max(1, Math.floor(sentences.length * 0.3));

        let summary = sentences.slice(0, summaryCount).join(" ");

        document.getElementById("output").innerText = summary;
    }, 1000);
}

function clearText() {
    input.value = "";
    document.getElementById("output").innerText = "";
    wordCount.innerText = "Word Count: 0";
}