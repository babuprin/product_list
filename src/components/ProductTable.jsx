export default function ProductTable({ products, onEdit }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-left">Product</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-right">Price</th>
            <th className="px-4 py-3 text-center">Stock</th>
            <th className="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {products.map((p) => (
            <tr
              key={p.id}
              className="hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 font-medium text-gray-800">
                {p.name}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {p.category}
              </td>
              <td className="px-4 py-3 text-right font-semibold">
                ₹{p.price}
              </td>
              <td className="px-4 py-3 text-center">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  p.stock < 5
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}>
                  {p.stock}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => onEdit(p)}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
