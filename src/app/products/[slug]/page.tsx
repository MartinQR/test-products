import Product from '~/models/Product';
import dbConnect from '~/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await dbConnect();
  
 const product = await Product?.findOne({ slug }).lean() as any;
console.log("Product Detail",product)
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-5xl mx-auto">
        <Link href="/products" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
          ← Regresar a catálogoo
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex items-center justify-center">
            <img src={product?.image} alt={product?.name} className="max-h-96 object-contain mix-blend-multiply" />
          </div>
          
          <div className="flex flex-col gap-4">
            <span className="text-blue-600 font-bold uppercase text-sm tracking-widest">{product?.category}</span>
            <h1 className="text-5xl font-extrabold text-gray-900">{product.name}</h1>
            <p className="text-2xl font-light text-gray-600">${product.price.toFixed(2)}</p>
            <div className="h-px bg-gray-100 my-4" />
            <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-600"><strong>Brand:</strong> {product.brand}</p>
              <p className="text-sm text-gray-600"><strong>Stock:</strong> {product.stock} units available</p>
            </div>

            {product.requiresPrescription && (
              <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm font-medium">
                ⚠️ This product requires a medical prescription.
              </div>
            )}
            
            <button className="mt-8 w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
              Favorito
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}