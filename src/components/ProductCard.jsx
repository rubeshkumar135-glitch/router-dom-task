function ProductCard({ product, cart, addToCart, removeFromCart }) {
  const exists = cart.find(item => item.id === product.id);

  return (
    <div className="bg-white shadow-lg p-4 rounded-xl">
      <img src={product.image} className="h-40 mx-auto object-contain" />
      <h2 className="font-bold mt-2">{product.title}</h2>
      <p className="text-green-600 font-semibold">${product.price}</p>

      {exists ? (
        <button
          onClick={() => removeFromCart(product.id)}
          className="bg-red-500 text-white px-4 py-2 mt-3 rounded"
        >
          Remove from Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-500 text-white px-4 py-2 mt-3 rounded"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default ProductCard;