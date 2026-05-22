'use client'
import { useEffect, useState } from "react";
import { CreditCard,Van } from 'lucide-react';

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}


export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(()=>{
    fetch('https://fakestoreapi.com/products/')
      .then((res) => {
        if (!res.ok) throw new Error ('network response wa not ok')
        return res.json();
      })
      .then((data) => {
        const mapPRoductos = data.map(p => ({ ...p, quantity: 1}));
        setProducts(mapPRoductos);
        setLoading(false);
      })
  })


  const subtotal = products.reduce((acc, prod) => acc + (prod.price * prod.quantity), 0);
  const iva = subtotal * 0.16; 
  const total = subtotal + iva;
  const handlePayment = (e) =>{
    e.preventDefault();
    alert('Form submitted without reloading!');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      {/* Navbar Simple */}
      <nav className="border-b bg-white px-8 py-4">
        <div className="flex space-x-6 text-sm font-medium text-gray-500">
          <span className="cursor-pointer hover:text-gray-900">Wallet Dashboard</span>
          <span className="border-b-2 border-black pb-4 text-black font-semibold">Checkout</span>
        </div>
      </nav>

      {/* Contenedor Principal */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">Checkout</h1>
        <p className="text-gray-500 text-sm mb-8">Completa tu compra de forma segura</p>

        {/* Layout Grid responsivo */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
          
          {/* Formulario de Pago (Card Izquierda) */}
          <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm md:col-span-7">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <div>
                <h2 className="font-semibold text-lg">Información de Pago</h2>
                <p className="text-xs text-gray-400">Ingresa los datos de tu tarjeta</p>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Número de Tarjeta</label>
                <input type="text" placeholder="1234 5678 9012 3456" className="w-full p-2.5 bg-gray-50 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black" required />
              </div>
              
              <div>
                <label className="block text-xs font-semibold mb-1">Nombre del Titular</label>
                <input type="text" placeholder="NOMBRE COMO APARECE EN LA TARJETA" className="w-full p-2.5 bg-gray-50 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Vencimiento</label>
                  <input type="text" placeholder="MM/AA" className="w-full p-2.5 bg-gray-50 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">CVV</label>
                  <input type="text" placeholder="123" className="w-full p-2.5 bg-gray-50 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black" required />
                </div>
              </div>

              {/* desglose rápido interno */}
              <div className="pt-4 border-t text-sm space-y-2 text-gray-600">
                <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>IVA (16%)</span><span>${iva.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-black text-base pt-2"><span>Total a Pagar</span><span>${total.toFixed(2)}</span></div>
              </div>

              <button type="submit" className="w-full bg-black text-white py-3 rounded-lg font-medium text-sm hover:bg-gray-900 transition-colors mt-4">
                Pagar ${total.toFixed(2)}
              </button>
            </form>
          </section>

          {/* Resumen del Pedido (Card Derecha) */}
          <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm md:col-span-5">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
              <div>
                <h2 className="font-semibold text-lg">Resumen del Pedido</h2>
                <p className="text-xs text-gray-400">{products.length} productos</p>
              </div>
            </div>

            {/* Lista de productos dinámica */}
            <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
              {products.map((product) => (
                <div key={product.id} className="flex items-center space-x-4 border-b pb-4 last:border-none last:pb-0">
                  <img src={product.image} alt={product.title} className="w-12 h-12 object-contain bg-gray-50 p-1 rounded-md border" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 truncate">{product.title}</h4>
                    <p className="text-xs text-gray-400">Cantidad: {product.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold">${(product.price * product.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Bloque de Totales Final */}
            <div className="mt-6 pt-4 border-t text-sm space-y-2">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500"><span>IVA (16%)</span><span>${iva.toFixed(2)}</span></div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
