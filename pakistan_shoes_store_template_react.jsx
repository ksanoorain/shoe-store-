export default function PakistanShoeStore() {
  const products = [
    {
      name: 'Running Shoes',
      price: 'PKR 6,500',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Casual Sneakers',
      price: 'PKR 5,200',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Sports Shoes',
      price: 'PKR 7,800',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Formal Shoes',
      price: 'PKR 8,500',
      image: 'https://images.unsplash.com/photo-1528701800489-20be9c7d3d0f?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  const categories = [
    {
      title: 'Men Shoes',
      image: 'https://images.unsplash.com/photo-1528701800489-20be9c7d3d0f?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Women Shoes',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Sports Collection',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* HEADER */}
      <header className="bg-black text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">👟 Pak Shoes Store</h1>
        <nav className="space-x-6 text-lg">
          <a href="#home" className="hover:text-gray-300">Home</a>
          <a href="#categories" className="hover:text-gray-300">Categories</a>
          <a href="#products" className="hover:text-gray-300">Products</a>
          <a href="#about" className="hover:text-gray-300">About</a>
          <a href="#contact" className="hover:text-gray-300">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="h-[85vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="bg-black/60 p-10 rounded-3xl max-w-2xl">
          <h2 className="text-5xl font-bold mb-4">🔥 Premium Shoes in Pakistan</h2>
          <p className="text-lg mb-6">
            Stylish, Comfortable & Affordable Shoes for Everyone
          </p>
          <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
            Shop Now
          </button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-10">🏷️ Shoe Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <img src={cat.image} className="h-60 w-full object-cover" />
              <h3 className="text-2xl font-semibold text-center p-4">{cat.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-16 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-10">⭐ Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <img src={p.image} className="h-64 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-gray-600">{p.price}</p>
                <button className="mt-3 w-full bg-black text-white py-2 rounded-xl">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-4">ℹ️ About Us</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700">
          Pak Shoes Store is a modern footwear brand in Pakistan offering high-quality,
          stylish, and durable shoes at affordable prices. We deliver comfort and fashion together.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 px-6 bg-black text-white text-center">
        <h2 className="text-4xl font-bold mb-4">📞 Contact Us</h2>
        <p>Email: info@pakshoes.pk</p>
        <p>Phone: +92 300 1234567</p>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-center py-4">
        © 2026 Pak Shoes Store. All Rights Reserved.
      </footer>

    </div>
  );
}
