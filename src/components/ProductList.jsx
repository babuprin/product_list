import ProductCard from "./ProductCard";
import ProductTable from "./ProductTable";

export default function ProductList({ products, view, onEdit }) {
  if (view === "list") {
    return <ProductTable products={products} onEdit={onEdit} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onEdit={onEdit} />
      ))}
    </div>
  );
}
