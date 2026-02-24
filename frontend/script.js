const API_BASE = "https://d1f3rg0rppwhhs.cloudfront.net/user";

async function createNote() {
    const noteId = document.getElementById("createId").value;
    const title = document.getElementById("createTitle").value;
    const content = document.getElementById("createContent").value;

    if (!noteId || !title || !content) {
        alert("All fields are required.");
        return;
    }

    try {
        const response = await fetch(API_BASE, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                noteid: Number(noteId),
                notetitle: title,
                note: content
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        document.getElementById("result").textContent =
            JSON.stringify(data, null, 2);

    } catch (error) {
        console.error("Create failed:", error);
    }
}

async function getNote() {
    const noteid = document.getElementById("getId").value;
    const notetitle = document.getElementById("getTitle").value;

    if (!noteid || !notetitle) {
        alert("Both noteid and notetitle are required.");
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}?noteid=${noteid}&notetitle=${encodeURIComponent(notetitle)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        document.getElementById("result").textContent =
            JSON.stringify(data, null, 2);

    } catch (error) {
        console.error("Get failed:", error);
    }
}           