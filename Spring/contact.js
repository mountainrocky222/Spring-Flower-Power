function pruefeFormular() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let nachricht = document.getElementById("nachricht").value.trim();
    let feedback = document.getElementById("feedback");

    if (name === "" || email === "" || nachricht === "") {
        feedback.style.color = "red";
        feedback.textContent = "Please enter a valid email address";
        return false;
    }

    if (!email.includes("@")) {
        feedback.style.color = "red";
        feedback.textContent = "⚠️ Bitte alle Felder ausfüllen!"
        return false;
    }

        feedback.style.color = "green";
        feedback.textContent = "✅ Nachricht erfolgreich gesendet (Demo)";

        return false; // verhindert echtes Absenden

    }