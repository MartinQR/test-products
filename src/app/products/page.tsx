import Product from '~/models/Product';
import dbConnect from '~/lib/db';
import Link from 'next/link';
import {useState} from "react"
import { ProductNew } from '~/types.tsx/type';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {

const[newProduct,setNewProduct]= useState<ProductNew>()

  const { q, cat } = await searchParams;
  
  await dbConnect();

  const query: any = {};
  
  if (q) {
    query.name = { $regex: q, $options: 'i' }; 
  }
  
  if (cat) {
    query.category = cat;
  }


  const products = await Product.find(query).lean();

  
  const categories = ['medicamentos', 'suplementos', 'cuidado-personal', 'dispositivos-medicos'];

  function handleSubmit(data:ProductNew){

  }

  function changeValue(field:string,value:any){
    console.log("Field",field,"Value",value)
    if(field == "price"){
         setNewProduct({...newProduct,[field]:parseInt(value)})
    }else{
        setNewProduct({...newProduct,[field]:value})
    }


  }
  
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto mb-12">
        {/* Encabezado */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold mb-4 text-gray-900">Beacon Health Catalog</h1>
          <p className="text-lg text-gray-600">
            Find the best health and wellness products.
          </p>
        </div>

        {/* filtros y Buéasqueda */}
        <div className="flex flex-col items-center gap-6">
          
          {/* Form para la búsqueda */}
          <form className="relative w-full max-w-md flex items-center">
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Search by name..."
              className="w-full p-4 pr-12 rounded-2xl border border-gray-200 shadow-sm outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 transition-all"
            />
            <button 
              type="submit"
              className="absolute right-3 bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
          {/* Categorías */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories?.map((category) => (
              <Link
                key={category}
                href={`/products?cat=${category}${q ? `&q=${q}` : ''}`}
                className={`px-4 py-2 rounded-full border text-sm font-bold transition-all capitalize ${
                  cat === category 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {category.replace('-', ' ')}
              </Link>
            ))}
            
            {(q || cat) && (
              <Link 
                href="/products" 
                className="px-4 py-2 text-sm text-red-500 font-medium hover:bg-red-50 rounded-full transition-colors"
              >
                Clear Filters ×
              </Link>
            )}
          </div>
        </div>
      </div>


<form onSubmit={handleSubmit}>
            <label>Name</label>
            <input type="text" value={newProduct?.name} onChange={(e)=>{changeValue("name",e.target.value.toString())}}></input>
            <input type="text" value={newProduct?.variant} onChange={(e)=>{changeValue("variant",e.target.value.toString())}}></input>
            <input type="number" value={newProduct?.price} onChange={(e)=>{changeValue("price",e.target.value)}}></input>
</form> 


      {/* <div>
         <Input value={newProduct?.name} onChange={(e)=>{setNewProduct({...newProduct,name:e.target.value.toSrtring()})}}>

        {/* {/* </Input> */}
        {/* <Input value={productNew?.variant} onChange={(e)=>{setNewProduct({...newProduct,variant:e.target.variant})}}>
        </Input>
        
        <Input value={productNew?.name} onChange={(e)=>{setNewProduct({...newProduct,name:e.target.value})}}>
        </Input> */} */}

      {/* </div> */} */}

      {/* GRID DE PRODUCTOSs */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products?.length > 0 ? (
          products?.map((product: any) => (
            <Link 
              href={`/products/${product.slug}`} 
              key={product._id.toString()}
              className="group flex flex-col rounded-2xl bg-white p-4 shadow-sm transition-all hover:shadow-xl border border-gray-100"
            >
              {/* Imagén */}
              <div className="mb-4 aspect-square w-full overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center p-4">
                <img 
                  src={product?.image} 
                  alt={product?.name} 
                  className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

              {/* Contenido */}
              <div className="flex flex-1 flex-col">
                <span className="mb-1 text-[10px] font-black uppercase tracking-widest text-blue-600">
                  {product.category.replace('-', ' ')}
                </span>
                <h2 className="mb-2 text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h2>
                <p className="mb-4 text-sm text-gray-500 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-2xl font-black text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.requiresPrescription && (
                    <span className="rounded-md bg-red-50 px-2 py-1 text-[9px] font-bold text-red-600 border border-red-100">
                      Require Preescripción
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-2xl text-gray-400 font-medium">No products found matching your search.</p>
            <Link href="/products" className="text-blue-600 font-bold mt-4 inline-block hover:underline">
              View all products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}