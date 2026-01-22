import { useState } from "react";
import "./App.css";
import AddNote from "./components/AddNote";
import Filter from "./components/Filter";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [currentText, setcurrentText] = useState("");
  const [currentColor, setcurrentColor] = useState("");
  const [search, setSearch] = useState("");

  const addNote = () => {
    if (!currentText) return;

    const newNote = {
      id: Date.now(),
      text: currentText,
      color: currentColor,
    };

    setNotes([newNote, ...notes]);
    setcurrentText("");
    console.log(notes);
  };
  return (
    <div className="">
      <div className="">
        <Filter search={search} setSearch={setSearch} />
        <AddNote
          currentText={currentText}
          setcurrentText={setcurrentText}
          currentColor={currentColor}
          setcurrentColor={setcurrentColor}
          addNote={addNote}
        />
        <NoteList notes={notes} search={search} />
      </div>
    </div>
  );
}

export default App;
