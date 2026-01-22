export default function AddNote({
  currentText,
  setcurrentText,
  currentColor,
  setcurrentColor,
  addNote,
}) {
  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className=" border-1 w-[70vh] flex flex-col items-center justify-center bg-white p-6 rounded-lg shadow-lg">
        <input
          className="bg-[#FFFFFF] w-[100%] h-20 p-2 border rounded"
          value={currentText}
          name="text"
          id="textPart"
          placeholder="Enter your note here..."
          onChange={(e) => setcurrentText(e.target.value)}
        />

        <div className=" color-btn flex flex-row justify-between items-center w-[100%] mt-6 px-6">
          <div className="flex gap-2">
            <div
              onClick={() => setcurrentColor("#F06292")}
              style={{
                backgroundColor: "#F06292",
                width: "30px",
                height: "30px",
                border:
                  currentColor === "#F06292"
                    ? "3px solid black"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            ></div>

            <div
              onClick={() => setcurrentColor("#BA68C8")}
              style={{
                backgroundColor: "#BA68C8",
                width: "30px",
                height: "30px",
                border:
                  currentColor === "#BA68C8"
                    ? "3px solid black"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            ></div>

            <div
              onClick={() => setcurrentColor("#FFD54F")}
              style={{
                backgroundColor: "#FFD54F",
                width: "30px",
                height: "30px",
                border:
                  currentColor === "#FFD54F"
                    ? "3px solid black"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            ></div>
            <div
              onClick={() => setcurrentColor("#4FC3F7")}
              style={{
                backgroundColor: "#4FC3F7",
                width: "30px",
                height: "30px",
                border:
                  currentColor === "#4FC3F7"
                    ? "3px solid black"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            ></div>
            <div
              onClick={() => setcurrentColor("#AED581")}
              style={{
                backgroundColor: "#AED581",
                width: "30px",
                height: "30px",
                border:
                  currentColor === "#AED581"
                    ? "3px solid black"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            ></div>
          </div>
          <button
            className="border-2 rounded-full w-[10vh] h-10 bg-blue-500 text-black"
            onClick={addNote}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}
