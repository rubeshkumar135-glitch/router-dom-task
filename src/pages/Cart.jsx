function Cart({ cart, removeFromCart, increaseQty, decreaseQty }) {

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const discount = total * 0.10;
  const finalPrice = total - discount;

  return (
    <div className="p-6">
      {cart.length === 0 && <h2>Your cart is empty</h2>}

      {cart.map(item => (
        <div key={item.id} className="flex justify-between items-center border-b py-4">
          <h3>{item.title}</h3>
          <div>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span className="mx-2">{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>
          <p>${(item.price * item.quantity).toFixed(2)}</p>
          <button
            onClick={() => removeFromCart(item.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="mt-6 text-right">
          <p>Total: ${total.toFixed(2)}</p>
          <p>Discount (10%): ${discount.toFixed(2)}</p>
          <h2 className="text-xl font-bold">
            Final Price: ${finalPrice.toFixed(2)}
          </h2>
        </div>
      )}
    </div>
  );
}

export default Cart;