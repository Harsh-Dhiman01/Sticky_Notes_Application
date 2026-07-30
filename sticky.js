let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function addNote() {

    const input = document.getElementById("noteInput");
    const text = input.value.trim();

    if(text === ""){
        alert("Please enter a note.");
        return;
    }

    notes.push(text);

    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";

    displayNotes();
}

function deleteNote(index){

    notes.splice(index,1);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();
}

function displayNotes(){

    const container = document.getElementById("notesContainer");

    container.innerHTML = "";

    notes.forEach((note,index)=>{

        container.innerHTML += `
            <div class="note">
                <button class="deleteBtn" onclick="deleteNote(${index})">X</button>
                <p>${note}</p>
            </div>
        `;

    });

}