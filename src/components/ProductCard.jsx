export default function ProductCard({ product, onEdit }) {
  return (
    <div className="group bg-white rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 p-5 flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {product.category}
        </p>

        <p className="text-2xl font-bold text-gray-900 mt-3">
          ₹{product.price}
        </p>

        <p className={`mt-2 text-sm font-medium ${
          product.stock < 5 ? "text-red-600" : "text-green-600"
        }`}>
          {product.stock < 5 ? "Low Stock" : "In Stock"} ({product.stock})
        </p>
      </div>

      <button
        onClick={() => onEdit(product)}
        className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition"
      >
        Edit Product
      </button>
    </div>
  );
}
