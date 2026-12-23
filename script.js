
const reportBtn = document.getElementById("reportBtn");

reportBtn.addEventListener("click", function () {
    alert("Road reporting form is coming soon!");
});
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f3f6f5;
    color: #18352b;
    line-height: 1.6;
}

header {
    background: #176b48;
    color: white;
    text-align: center;
    padding: 24px 16px;
}

main {
    max-width: 700px;
    margin: 24px auto;
    padding: 0 16px;
}

.hero {
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 2px 8px #00000012;
}

label {
    display: block;
    font-weight: bold;
    margin-top: 16px;
}

input, select, textarea {
    width: 100%;
    padding: 12px;
    margin-top: 6px;
    border: 1px solid #b8c7bf;
    border-radius: 8px;
    font: inherit;
    background: white;
    color: #18352b;
}

textarea {
    resize: vertical;
}

button {
    background: #176b48;
    color: white;
    border: none;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    width: 100%;
    margin-top: 20px;
}

button:hover {
    background: #105137;
}

#result {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}

footer {
    text-align: center;
    padding: 16px;
    color: #52645b;
}
