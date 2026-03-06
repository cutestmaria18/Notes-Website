const notesDiv = document.querySelector("#notes-div");
const notesBtn = document.querySelector("#notes-btn");
const trashDiv = document.querySelector("#trash-div");
const trashBtn = document.querySelector("#trash-btn");

// localStorage LOGIC AND VARIABLES

for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);

  if (key.startsWith("new-note") || key.startsWith("deleted")) {
    const { title, content } = JSON.parse(localStorage.getItem(key));

    if (key.startsWith("new-note")) {
      notesDiv.insertAdjacentHTML(
        "beforeend",
        `<div class="new-or-deleted-note-div" id="${key}">
        <div class="container-for-title-and-content">
    <h2>${title}</h2>
    <p>${content}</p></div>
    <div class="container-for-delete-or-restore-note-btn"><button class="delete-or-restore-note-btn"><img src="assets/icons/trash.png" alt="Delete Note"></button></div>
    </div>`,
      );
    } else if (key.startsWith("deleted")) {
      trashDiv.insertAdjacentHTML(
        "beforeend",
        `<div class="new-or-deleted-note-div" id="${key}">
        <div class="container-for-title-and-content">
    <h2>${title}</h2>
    <p>${content}</p></div>
    <div class="container-for-delete-or-restore-note-btn"><button class="delete-or-restore-note-btn"><img src="assets/icons/notes.png" alt="Delete Note"></button></div>
    </div>`,
      );
    }
  }

  const deleteAllForeverBtn = trashDiv.querySelector("#delete-all-forever-btn");
  deleteAllForeverBtn.disabled = trashDiv.childElementCount === 1;
}

// NOTES AND TRASH BUTTONS LOGIC AND VARIABLES

notesBtn.addEventListener("click", () => {
  trashBtn.style.transform = "scale(1)";
  trashBtn.style.borderWidth = "2px";
  notesBtn.style.transform = "scale(1.1)";
  notesBtn.style.borderWidth = "4px";
  trashDiv.style.display = "none";
  notesDiv.style.display = "flex";
});

trashBtn.addEventListener("click", () => {
  notesBtn.style.transform = "scale(1)";
  notesBtn.style.borderWidth = "2px";
  trashBtn.style.transform = "scale(1.1)";
  trashBtn.style.borderWidth = "4px";
  notesDiv.style.display = "none";
  trashDiv.style.display = "flex";
});

// ADD NOTE LOGIC AND VARIABLES

const addNoteBtn = document.querySelector("#add-note-btn");
addNoteBtn.addEventListener("click", () => {
  addNoteBtn.disabled = true;
  notesDiv.insertAdjacentHTML(
    "beforeend",
    `<form id="create-new-note-form">
    <input 
      id="title-of-note-input" 
      name="title"
      type="text" 
      placeholder="Your Title..." 
      required 
    />

    <textarea 
      id="content-of-note-textarea"
      name="content" 
      placeholder="Your Content..." 
      required
    ></textarea>
    
    <div id="container-for-cancel-and-save-buttons">
    <button type="button" id="cancel-create-btn" class="cancel-or-save-create-note-btn">Cancel</button>
    <button type="submit" class="cancel-or-save-create-note-btn">Save</button>
    </div>
    </form>`,
  );

  const contentTextarea = notesDiv.querySelector("#content-of-note-textarea");
  const autoResize = (el) => {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  };
  contentTextarea.addEventListener("input", () => autoResize(contentTextarea));
  autoResize(contentTextarea);

  const createNewNoteForm = notesDiv.querySelector("#create-new-note-form");

  createNewNoteForm.scrollIntoView({ behavior: "smooth", block: "start" });

  const cancelCreateNoteBtn = notesDiv.querySelector("#cancel-create-btn");
  cancelCreateNoteBtn.addEventListener("click", () => {
    notesDiv.removeChild(createNewNoteForm);
    addNoteBtn.disabled = false;
  });

  createNewNoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = createNewNoteForm.title.value;
    const content = createNewNoteForm.content.value;
    const idMaker = Date.now().toString();
    notesDiv.insertAdjacentHTML(
      "beforeend",
      `<div class="new-or-deleted-note-div" id="new-note-${idMaker}">
      <div class="container-for-title-and-content">
      <h2>${title}</h2>
      <p>${content}</p></div>
      <div class="container-for-delete-or-restore-note-btn"><button class="delete-or-restore-note-btn">
        <img src="assets/icons/trash.png" alt="Delete Note">
      </button></div>
      </div>
      `,
    );

    const viewBtnClasslist = document.querySelector("#view-btn").classList;
    if (viewBtnClasslist.contains("list-view")) {
      changeToListView();
    } else if (viewBtnClasslist.contains("table-view")) {
      changeToTableView();
    }

    localStorage.setItem(
      `new-note-${idMaker}`,
      JSON.stringify({
        title: title,
        content: content,
      }),
    );

    notesDiv.removeChild(createNewNoteForm);
    addNoteBtn.disabled = false;
  });
});

// DELETE AND RESTORE BUTTONS LOGIC AND VARIABLES

notesDiv.addEventListener("click", (event) => {
  const deleteNoteBtn = event.target.closest(".delete-or-restore-note-btn");

  if (!deleteNoteBtn) return;

  const newNoteDiv = deleteNoteBtn.parentElement.parentElement;
  const title = newNoteDiv.querySelector("h2").textContent;
  const content = newNoteDiv.querySelector("p").textContent;
  const deletedId = "deleted-" + newNoteDiv.id;

  trashDiv.insertAdjacentHTML(
    "beforeend",
    `<div class="new-or-deleted-note-div" id="${deletedId}">
    <div class="container-for-title-and-content">
    <h2>${title}</h2>
    <p>${content}</p></div>
    <div class="container-for-delete-or-restore-note-btn"><button class="delete-or-restore-note-btn"><img src="assets/icons/notes.png" alt="Restore Note"></button></div>
    </div>
      `,
  );

  const viewBtnClasslist = document.querySelector("#view-btn").classList;
  if (viewBtnClasslist.contains("list-view")) {
    changeToListView();
  } else if (viewBtnClasslist.contains("table-view")) {
    changeToTableView();
  }

  localStorage.removeItem(newNoteDiv.id);
  localStorage.setItem(deletedId, JSON.stringify({ title, content }));
  notesDiv.removeChild(newNoteDiv);

  const deleteAllForeverBtn = trashDiv.querySelector("#delete-all-forever-btn");
  deleteAllForeverBtn.disabled = trashDiv.childElementCount === 1;
});

trashDiv.addEventListener("click", (event) => {
  const restoreNoteBtn = event.target.closest(".delete-or-restore-note-btn");

  if (!restoreNoteBtn) return;

  const deletedNoteDiv = restoreNoteBtn.parentElement.parentElement;
  const title = deletedNoteDiv.querySelector("h2").textContent;
  const content = deletedNoteDiv.querySelector("p").textContent;
  const restoredId = deletedNoteDiv.id.replace("deleted-", "");

  notesDiv.insertAdjacentHTML(
    "beforeend",
    `<div class="new-or-deleted-note-div" id="${restoredId}">
    <div class="container-for-title-and-content">
    <h2>${title}</h2>
    <p>${content}</p></div>
    <div class="container-for-delete-or-restore-note-btn"><button class="delete-or-restore-note-btn"><img src="assets/icons/trash.png" alt="Delete Note"></button></div>
    </div>
      `,
  );

  const viewBtnClasslist = document.querySelector("#view-btn").classList;
  if (viewBtnClasslist.contains("list-view")) {
    changeToListView();
  } else if (viewBtnClasslist.contains("table-view")) {
    changeToTableView();
  }

  localStorage.removeItem(deletedNoteDiv.id);
  localStorage.setItem(restoredId, JSON.stringify({ title, content }));
  trashDiv.removeChild(deletedNoteDiv);

  const deleteAllForeverBtn = trashDiv.querySelector("#delete-all-forever-btn");
  deleteAllForeverBtn.disabled = trashDiv.childElementCount === 1;
});

// CHANGING NOTES VIEW LOGIC AND VARIABLES

const viewBtn = document.querySelector("#view-btn");
const viewBtnImg = viewBtn.querySelector("img");

function changeToTableView() {
  viewBtnImg.src = "assets/icons/table.png";
  notesDiv.style.flexDirection = "row";
  notesDiv.style.justifyContent = "center";
  trashDiv.style.flexDirection = "row";
  trashDiv.style.justifyContent = "center";
  const newNotes = notesDiv.querySelectorAll(".new-or-deleted-note-div");
  newNotes.forEach((note) => {
    note.style.width = "20%";
  });
  const deletedNotes = trashDiv.querySelectorAll(".new-or-deleted-note-div");
  deletedNotes.forEach((note) => {
    note.style.width = "20%";
  });
  viewBtn.classList.remove("list-view");
  viewBtn.classList.add("table-view");
  localStorage.setItem("userView", "table-view");
}

function changeToListView() {
  viewBtnImg.src = "assets/icons/list.png";
  notesDiv.style.flexDirection = "column";
  notesDiv.style.justifyContent = "flex-start";
  trashDiv.style.flexDirection = "column";
  trashDiv.style.justifyContent = "flex-start";
  const newNotes = notesDiv.querySelectorAll(".new-or-deleted-note-div");
  newNotes.forEach((note) => {
    note.style.width = "80%";
  });
  const deletedNotes = trashDiv.querySelectorAll(".new-or-deleted-note-div");
  deletedNotes.forEach((note) => {
    note.style.width = "80%";
  });
  viewBtn.classList.remove("table-view");
  viewBtn.classList.add("list-view");
  localStorage.setItem("userView", "list-view");
}

const userView = localStorage.getItem("userView");
if (userView === "table-view") {
  changeToTableView();
} else {
  changeToListView();
}

viewBtn.addEventListener("click", () => {
  if (viewBtn.classList.contains("list-view")) {
    changeToTableView();
  } else if (viewBtn.classList.contains("table-view")) {
    changeToListView();
  }
});

// DELETE ALL FOREVER LOGIC AND VARIABLES

const deleteAllForeverBtn = trashDiv.querySelector("#delete-all-forever-btn");
deleteAllForeverBtn.addEventListener("click", () => {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div id="container-for-modal">
    <div id="modal-for-delete-all-forever">
    <div id="container-for-h2"><h2>Deleting all notes forever</h2></div>
    <div id="container-for-p"><p>Do you want to delete all of your notes forever?</p></div>
    <div>
    <button type="button" id="cancel-delete-btn">Cancel</button>
    <button type="button" id="confirm-btn">Confirm</button>
    </div>
    </div>
    </div>`,
  );

  const containerForModal = document.querySelector("#container-for-modal");

  const cancelDeleteBtn = containerForModal.querySelector("#cancel-delete-btn");
  cancelDeleteBtn.addEventListener("click", () => {
    document.body.removeChild(containerForModal);
  });

  const confirmBtn = document.querySelector("#confirm-btn");
  let i = 5;
  confirmBtn.disabled = true;
  confirmBtn.textContent = `Confirm(${i})`;
  const timer = setInterval(() => {
    i--;
    if (i > 0) {
      confirmBtn.textContent = `Confirm(${i})`;
    } else {
      clearInterval(timer);
      confirmBtn.textContent = "Confirm";
      confirmBtn.disabled = false;
    }
  }, 1000);
  confirmBtn.addEventListener("click", () => {
    const allDeletesNotes = trashDiv.querySelectorAll(
      ".new-or-deleted-note-div",
    );

    allDeletesNotes.forEach((note) => {
      localStorage.removeItem(note.id);
      trashDiv.removeChild(note);
    });

    document.body.removeChild(containerForModal);
    const deleteAllForeverBtn = trashDiv.querySelector(
      "#delete-all-forever-btn",
    );
    deleteAllForeverBtn.disabled = trashDiv.childElementCount === 1;
  });
});

// SEARCH NOTES LOGIC AND VARIABLES

const containerForSearch = document.querySelector(
  "#container-for-search-and-view",
);
const searchBtn = containerForSearch.querySelector("#search-btn");

searchBtn.addEventListener("click", () => {
  searchBtn.style.borderWidth = "4px";
  let containerForCloseAndInput = containerForSearch.querySelector(
    "#container-for-close-and-input",
  );
  if (!containerForCloseAndInput) {
    containerForSearch.insertAdjacentHTML(
      "afterbegin",
      `
    <div id="container-for-close-and-input">
    <button 
      class="header-btn" 
      id="close-input-btn">
      <img src="assets/icons/close.png" alt="Close Input">
    </button>
    <input 
      id="search-input" 
      type="text" 
      placeholder="Search Note..." 
      required>
    </div>`,
    );
  }

  containerForCloseAndInput = containerForSearch.querySelector(
    "#container-for-close-and-input",
  );
  const allNotes = notesDiv.querySelectorAll(".new-or-deleted-note-div");
  const allDeletedNotes = trashDiv.querySelectorAll(".new-or-deleted-note-div");

  const closeBtn = containerForCloseAndInput.querySelector("#close-input-btn");
  closeBtn.addEventListener("click", () => {
    containerForSearch.removeChild(containerForCloseAndInput);
    searchBtn.style.borderWidth = "2px";
    allNotes.forEach((note) => {
      note.style.display = "flex";
    });
    allDeletedNotes.forEach((note) => {
      note.style.display = "flex";
    });
  });

  const searchInput = containerForCloseAndInput.querySelector("#search-input");
  searchInput.addEventListener("input", () => {
    allNotes.forEach((note) => {
      if (
        note.textContent.includes(searchInput.value) ||
        searchInput.value === ""
      ) {
        note.style.display = "flex";
      } else if (!note.textContent.includes(searchInput.value)) {
        note.style.display = "none";
      }
    });
    allDeletedNotes.forEach((note) => {
      if (
        note.textContent.includes(searchInput.value) ||
        searchInput.value === ""
      ) {
        note.style.display = "flex";
      } else if (!note.textContent.includes(searchInput.value)) {
        note.style.display = "none";
      }
    });
  });
});
