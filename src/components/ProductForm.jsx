import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: "",
};

export default function ProductForm({ onSave, editingProduct }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) setForm(editingProduct);
  }, [editingProduct]);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Product name is required";
    if (!form.price) errs.price = "Price is required";
    if (!form.category) errs.category = "Category is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSave(form);
    setForm(emptyForm);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        {editingProduct ? "Edit Product" : "Add New Product"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {["name", "price", "category", "stock"].map((field) => (
          <div key={field}>
            <input
              type={field === "price" || field === "stock" ? "number" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: e.target.value })
              }
            />
            {errors[field] && (
              <p className="text-red-600 text-xs mt-1">
                {errors[field]}
              </p>
            )}
          </div>
        ))}
      </div>

      <textarea
        placeholder="Description (optional)"
        className="w-full mt-4 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <button
        onClick={submit}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
      >
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </div>
  );
}
