import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    title: 'Vintage Blend',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
    imageSrc: '/images/vintage-blend.png',
    alt: 'Vintage Blend',
  },
  {
    id: 2,
    title: 'Brushwood Pipe',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
    imageSrc: '/images/image 24.png',
    alt: 'Brushwood Pipe',
  },
  {
    id: 3,
    title: 'Brushwood Pipe',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
    imageSrc: '/images/image 23.png',
    alt: 'Brushwood Pipe',
  },
  {
    id: 4,
    title: 'Brushwood Pipe',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
    imageSrc: '/images/vintage-blend-2.png',
    alt: 'Brushwood Pipe',
  },
];

export default function FeaturedProducts() {
  return (
    <section className="w-full bg-black shadow-md py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">Our Featured Products</h2>
        <p className="text-[#D2863C] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto mb-8">
          Experience rich, smooth tobacco made using time-honored methods and sustainable practices.
        </p>
        <div className="flex justify-end my-4">
          <a href="#" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8">
          <button className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-700 transition-colors">
            View Products
          </button>
        </div>
      </div>
    </section>
  );
}