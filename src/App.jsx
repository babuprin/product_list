import { useState } from "react";
import initialProducts from "./data/initialProducts";
import useDebounce from "./hooks/useDebounce";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import Navbar from "./components/Navbar";

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);

  const debouncedSearch = useDebounce(search);
  const limit = 6;

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const saveProduct = (product) => {
    if (product.id) {
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setEditing(null);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-4 md:px-25">
        <ProductForm onSave={saveProduct} editingProduct={editing} />

        <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
          <SearchBar value={search} onChange={setSearch} />
          <ViewToggle view={view} setView={setView} />
        </div>

        <ProductList products={paginated} view={view} onEdit={setEditing} />

        <Pagination
          total={filtered.length}
          page={page}
          setPage={setPage}
          limit={limit}
        />
      </div>
    </>
  );
}
