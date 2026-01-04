export default function Pagination({ total, page, setPage, limit }) {
    const pages = Math.ceil(total / limit);
  
    return (
      <div className="flex justify-center gap-2 mt-6">
        {[...Array(pages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 rounded ${
              page === i + 1 ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  }
  