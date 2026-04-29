
const form = document.getElementById("supportForm");

if(form){
    form.addEventListener("submit", e=>{
        e.preventDefault();

        const eintrag = {
            firstname: document.getElementById("firstname").value,
            lastname: document.getElementById("lastname").value,
            email: document.getElementById("email").value,
            address: document.getElementById("address").value,
            phone: document.getElementById("phone").value,
            message: document.getElementById("message").value
        };

        let liste = JSON.parse(localStorage.getItem("requests")) || [];
        liste.push(eintrag);
        localStorage.setItem("requests", JSON.stringify(liste));

        alert("Anfrage gesendet!");
        form.reset();
    });
}


const panel = document.getElementById("outputPanel");
if(panel){
    let liste = JSON.parse(localStorage.getItem("requests")) || [];

    function render(){
        panel.innerHTML = "";
        if(liste.length === 0){
            panel.innerHTML = "<p>Keine Anfragen vorhanden.</p>";
            return;
        }

        liste.forEach((e,i)=>{
            const div = document.createElement("div");
            div.className = "entry";
            div.innerHTML = `
                <b>${e.firstname} ${e.lastname}</b><br>
                Email: ${e.email}<br>
                Adresse: ${e.address}<br>
                Telefon: ${e.phone}<br>
                Problem: ${e.message}<br>
                <button onclick="loeschen(${i})">Löschen</button>
            `;
            panel.appendChild(div);
        });
    }

    window.loeschen = function(i){
        liste.splice(i,1);
        localStorage.setItem("requests", JSON.stringify(liste));
        render();
    }

    document.getElementById("deleteRequestsBtn").addEventListener("click", ()=>{
        liste = [];
        localStorage.removeItem("requests");
        render();
    });

    render();
}