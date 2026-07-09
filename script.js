async function sendPrompt() {

    let prompt = document.getElementById("prompt").value;

    if (prompt.trim() === "") {
        alert("Please enter a question.");
        return;
    }

    document.getElementById("result").innerHTML = "Thinking...";

    let response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: prompt
        })
    });

    let data = await response.json();

    document.getElementById("result").innerHTML = data.answer;
}