// ================= LOGIN =================
async function loginUser(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let res = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    let data = await res.json();

    if (data.success) {
        localStorage.setItem("role", data.role);
        window.location.href = "/pages/dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid credentials";
    }
}

// ================= SEARCH BOOK =================
async function searchBook(e) {
    e.preventDefault();

    let name = document.getElementById("bookName").value;

    if (!name) {
        document.getElementById("error").innerText =
            "Please enter book name";
        return false;
    }

    let res = await fetch("/books");
    let books = await res.json();

    let filtered = books.filter((b) =>
        b.name.toLowerCase().includes(name.toLowerCase())
    );

    let html = "";

    filtered.forEach((b) => {
        html += `
        <tr>
            <td>${b.name}</td>
            <td>${b.author}</td>
            <td><input type="radio" name="selectBook"></td>
        </tr>`;
    });

    document.getElementById("results").innerHTML = html;
}

// ================= ADD BOOK =================
async function addBook(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    if (!name || !author) {
        alert("All fields required");
        return false;
    }

    await fetch("/addBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, author })
    });

    alert("Book added successfully");
}
// ================= ISSUE BOOK =================
async function issueBook(e) {
    e.preventDefault();

    let book = document.getElementById("book").value;
    let issueDate = new Date(document.getElementById("issueDate").value);
    let today = new Date();

    if (issueDate < today) {
        document.getElementById("error").innerText =
            "Issue date cannot be in the past";
        return false;
    }

    // Auto return date = +15 days
    let returnDate = new Date(issueDate);
    returnDate.setDate(issueDate.getDate() + 15);

    let returnDateStr = returnDate.toISOString().split("T")[0];
    document.getElementById("returnDate").value = returnDateStr;

    // Save transaction
    await fetch("/issueBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            book,
            issueDate: issueDate.toISOString(),
            returnDate: returnDate.toISOString(),
            returned: false
        })
    });

    alert("Book Issued Successfully");
}
// ================= RETURN BOOK =================
async function returnBook(e) {
    e.preventDefault();

    let book = document.getElementById("book").value;

    let res = await fetch("/transactions");
    let transactions = await res.json();

    let record = transactions.find(t => t.book === book && !t.returned);

    if (!record) {
        document.getElementById("error").innerText = "No record found";
        return false;
    }

    localStorage.setItem("returnBook", JSON.stringify(record));

    // Redirect to fine page ALWAYS
    window.location.href = "/pages/fine.html";
}
// ================= FINE =================
function payFine() {
    let record = JSON.parse(localStorage.getItem("returnBook"));

    let returnDate = new Date(record.returnDate);
    let today = new Date();

    let fine = 0;

    if (today > returnDate) {
        let diff = Math.ceil((today - returnDate) / (1000 * 60 * 60 * 24));
        fine = diff * 10; // ₹10 per day
    }

    document.getElementById("details").innerText =
        "Fine Amount: ₹" + fine;

    let checkbox = document.getElementById("finePaid");

    if (fine > 0 && !checkbox.checked) {
        document.getElementById("error").innerText =
            "Please pay fine to proceed";
        return;
    }

    completeReturn(record.book);
}
async function completeReturn(book) {
    await fetch("/returnBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ book })
    });

    alert("Book Returned Successfully");
    window.location.href = "/pages/dashboard.html";
}
// ================= ADD BOOK (VALIDATED) =================
async function addBook(e) {
    e.preventDefault();

    let type = document.querySelector('input[name="type"]:checked').value;
    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    if (!name || !author) {
        document.getElementById("error").innerText = "All fields are required";
        return false;
    }

    await fetch("/addBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ type, name, author })
    });

    alert("Book Added Successfully");
}
// ================= UPDATE BOOK =================
async function updateBook(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    if (!name || !author) {
        alert("All fields required");
        return false;
    }

    await fetch("/updateBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, author })
    });

    alert("Book Updated");
}
// ================= ADD MEMBERSHIP =================
async function addMembership(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let duration = document.querySelector('input[name="duration"]:checked').value;

    if (!name) {
        alert("All fields required");
        return false;
    }

    await fetch("/addMembership", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, duration })
    });

    alert("Membership Added");
}
// ================= UPDATE MEMBERSHIP =================
async function updateMembership(e) {
    e.preventDefault();

    let id = document.getElementById("id").value;
    let action = document.querySelector('input[name="action"]:checked').value;

    await fetch("/updateMembership", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, action })
    });

    alert("Membership Updated");
}
// ================= USER MANAGEMENT =================
async function manageUser(e) {
    e.preventDefault();

    let type = document.querySelector('input[name="type"]:checked').value;
    let name = document.getElementById("name").value;

    let message = document.getElementById("message");

    if (!name) {
        message.style.color = "red";
        message.innerText = "Name is required";
        return false;
    }

    if (type === "new") {
        message.style.color = "green";
        message.innerText = "New user created successfully!";
    } else {
        message.style.color = "green";
        message.innerText = "User updated successfully!";
    }
}


async function updateBook(e) {
    e.preventDefault();

    if (!confirm("Are you sure you want to update this book?")) return;

    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    await fetch("/updateBook", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, author })
    });

    alert("Book Updated Successfully");
}

function logout() {
    // clear session data
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    // redirect to login
    window.location.href = "login.html";
}