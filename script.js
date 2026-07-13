const titleInput = document.getElementById("title");
const noteInput = document.getElementById("note");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

displayNotes();

addBtn.addEventListener("click", function () {

    const title = titleInput.value.trim();
    const note = noteInput.value.trim();

    if (title === "" || note === "") {
        alert("Please fill all fields.");
        return;
    }

    const currentDate = new Date().toLocaleString();

    if (editIndex === -1) {

        notes.push({
            title: title,
            note: note,
            date: currentDate
        });

    } else {

        notes[editIndex].title = title;
        notes[editIndex].note = note;
        notes[editIndex].date = currentDate;

        editIndex = -1;
        addBtn.textContent = "Save Note";
    }

    localStorage.setItem("notes", JSON.stringify(notes));

    titleInput.value = "";
    noteInput.value = "";

    displayNotes();

});

function displayNotes() {

    notesContainer.innerHTML = "";

    if (notes.length === 0) {

        notesContainer.innerHTML =
        `<p style="text-align:center;color:gray;font-size:18px;">
            No Notes Available
        </p>`;

        return;
    }

    notes.forEach(function(item, index){

        notesContainer.innerHTML += `

        <div class="note-card">

            <h2>${item.title}</h2>

            <p>${item.note}</p>

            <div class="note-footer">

                <span class="date">${item.date}</span>

                <div class="actions">

                    <button class="edit-btn" onclick="editNote(${index})">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="deleteNote(${index})">
                        Delete
                    </button>

                </div>

            </div>

        </div>

        `;
    });

}

function deleteNote(index){

    if(confirm("Delete this note?")){

        notes.splice(index,1);

        localStorage.setItem("notes", JSON.stringify(notes));

        displayNotes();

    }

}

function editNote(index){

    titleInput.value = notes[index].title;

    noteInput.value = notes[index].note;

    editIndex = index;

    addBtn.textContent = "Update Note";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}