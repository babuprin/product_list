export default function ViewToggle({ view, setView }) {
  return (
    <div className="flex bg-gray-200 rounded-full p-1">
      {["grid", "list"].map((type) => (
        <button
          key={type}
          onClick={() => setView(type)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition ${
            view === type
              ? "bg-blue-600 text-white shadow"
              : "text-gray-600"
          }`}
        >
          {type === "grid" ? "Card View" : "List View"}
        </button>
      ))}
    </div>
  );
}
