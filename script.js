
const reportBtn = document.getElementById("reportBtn");

reportBtn.addEventListener("click", function () {
    alert("Road reporting form is coming soon!");
});
* {
    box-sizing: border-box;
}

const form = document.getElementById("reportForm");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const road = document.getElementById("roadName").value;
    const ward = document.getElementById("ward").value;
    const type = document.getElementById("damageType").value;
    const severity = document.getElementById("severity").value;
    const description =
        document.getElementById("description").value;

    result.textContent =
        "Report preview\n\n" +
        "Road: " + road + "\n" +
        "Ward: " + ward + "\n" +
        "Damage: " + type + "\n" +
        "Severity: " + severity + "\n" +
        "Description: " + description +
        "\n\nNot yet submitted or saved.";
});


  
   
