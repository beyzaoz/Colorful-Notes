export default function Filter({ search, setSearch }) {
  return (
    <div className="flex flex-col items-center justify-center my-10">
      <h1 className="text-3xl text-[#808080] font-bold pb-10">NotesApp</h1>
      <input
        className="border-1 rounded-full w-24 text-center"
        type="text"
        value={search}
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
