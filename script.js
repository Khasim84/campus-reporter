let user = {};
let complaints = [];

function login() {
    let email = document.getElementById("email").value;

    if (!email.endsWith("@vishnu.edu.in")) {
        document.getElementById("error").innerText = "Invalid college email";
        return;
    }

    user = {
        name: document.getElementById("name").value,
        reg: document.getElementById("reg").value,
        phone: document.getElementById("phone").value,
        email: email
    };

    show("home");
}

function show(page) {
    document.querySelectorAll("#app > div").forEach(d => d.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");
}

function showReport() {
    show("report");
}

function showView() {
    show("view");
    displayComplaints();
}

function backHome() {
    show("home");
}

function updateLocation() {
    let type = document.getElementById("locationType").value;
    let d = document.getElementById("dynamic");

    if (type === "Hostel") {
        d.innerHTML = `
            <select id="hostelType">
                <option>Boys</option>
                <option>Girls</option>
            </select>
            <input id="hostelName" placeholder="Hostel Name">
        `;
    } else if (type === "Block") {
        d.innerHTML = `
            <select id="block">
                <option>A</option>
                <option>B</option>
                <option>C</option>
            </select>
            <select id="placeType">
                <option>Classroom</option>
                <option>Lab</option>
                <option>Area</option>
            </select>
            <input id="extra" placeholder="Enter details">
        `;
    } else if (type === "Area") {
        d.innerHTML = `<input id="area" placeholder="Enter area name">`;
    }
}

function submitComplaint() {
    let problem = document.getElementById("problem").value;

    let complaint = {
        ...user,
        problem: problem,
        status: "Pending"
    };

    complaints.push(complaint);

    alert("Complaint Submitted");
    show("home");
}

function displayComplaints() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    complaints.forEach(c => {
        list.innerHTML += `
            <div class="card">
                <p><b>${c.name}</b></p>
                <p>${c.problem}</p>
                <p>Status: ${c.status}</p>
            </div>
        `;
    });
}