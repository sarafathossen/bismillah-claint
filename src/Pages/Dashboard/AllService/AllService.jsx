import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";
import Loading from "../../Loading/Loading";

const AllProducts = () => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://bismillah-tan.vercel.app/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();

      // সব ব্র্যান্ডের প্রোডাক্ট এক জায়গায় মাপ
      const allProducts = data.flatMap(brandItem =>
        brandItem.products.map(product => ({
          ...product,
          brand: brandItem.brand,
          category: brandItem.category,
          currency: brandItem.currency
        }))
      );

      // Sort by newest (assuming _id creation date order)
      const sortedProducts = allProducts.sort((a, b) => new Date(b._id) - new Date(a._id));
      setProductsData(sortedProducts);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`https://bismillah-tan.vercel.app/products/${id}`, { method: "DELETE" });
          if (!res.ok) throw new Error("Failed to delete product");

          Swal.fire({
            title: "Deleted!",
            text: "Product deleted successfully.",
            icon: "success"
          });

          fetchProducts(); // রিফ্রেশ
        } catch (err) {
          Swal.fire("Error!", err.message, "error");
        }
      }
    });
  };

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = productsData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(productsData.length / productsPerPage);

  const handlePrev = () => { if (currentPage > 1) setCurrentPage(currentPage - 1); };
  const handleNext = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };

  if (loading) return <Loading />;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
        All Products ({productsData.length})
      </h2>

      <div className="overflow-x-auto items-center">
        <table className="table table-zebra w-full text-sm sm:text-base md:text-base items-center">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Discount Price</th>
              <th>Stock</th>
              <th>Delivery</th>
              
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((product, index) => (
              <tr key={product.id} className="hover:bg-base-100">
                <td>{indexOfFirst + index + 1}</td>
                <td>{product.name}</td>
                <td>{product.brand}</td>
                <td>{product.category}</td>
                <td>৳ {product.price}</td>
                <td>৳ {product.discount_price}</td>
                <td>{product.stock}</td>
                <td className="flex gap-1">
                  {product.delivery.cash_on_delivery && <span className="badge badge-info">COD</span>}
                  {product.delivery.home_delivery && <span className="badge badge-success">Home</span>}
                </td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-center gap-2 mt-4 items-center">
        <button className="btn btn-sm" onClick={handlePrev} disabled={currentPage === 1}>Prev</button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn btn-sm ${currentPage === i + 1 ? "btn-primary" : ""}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button className="btn btn-sm" onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
      </div>
    </div>
  );
};

export default AllProducts;
