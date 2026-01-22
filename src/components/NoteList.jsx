export default function NoteList({ notes, search }) {
  const filteredNote = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className=" flex flex-col items-center">
      <div className="mt-6 w-[40%] flex flex-col gap-2">
        {filteredNote.map((note) => (
          <div
            key={note.id}
            style={{
              backgroundColor: note.color,
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
}
