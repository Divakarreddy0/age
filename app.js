// app.js

async function getAgePredication() {
    const nameInput = document.getElementById("person_name").value.trim();
    if (!nameInput) {
        alert(" Please enter a name!");
        return;
    }

    try {
        
        const response = await fetch(`https://api.agify.io?name=${nameInput}`);
        const data = await response.json();

        
        document.getElementById("result_data").textContent =
            `${data.name} is predicted to be ${data.age} years old`;

        document.getElementById("name").textContent = data.name || "N/A";
        document.getElementById("age").textContent = data.age || "N/A";
        document.getElementById("count").textContent = data.count || "N/A";

    } catch (error) {
        console.error("Error fetching age prediction:", error);
        alert(" Something went wrong. Try again later!");
    }
}
