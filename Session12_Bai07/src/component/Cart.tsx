const cartItems = [
  'Cart', 'Cart', 'Cart', 'Cart',
  'Cart', 'Cart', 'Cart', 'Cart',
  'Cart', 'Cart', 'Cart', 'Cart'
];

function Cart() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      padding: '20px',
      backgroundColor: '#ffe4e1',
      flex: 1
    }}>
      {cartItems.map((item, index) => (
        <div key={index} style={{
          backgroundColor: 'white',
          border: '1px solid #ccc',
          padding: '30px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontWeight: 'bold',
          fontSize: '18px'
        }}>
          {item}
        </div>
      ))}
    </div>
  );
}

export default Cart;
