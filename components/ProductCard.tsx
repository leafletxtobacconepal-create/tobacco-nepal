import Image from 'next/image';

type Product = {
  _id: string;
  imageSrc?: string;
  alt?: string; 
  name: string;
  description: string;
};

export default function ProductCard({ product }: { product: Product }) {
  
  return (
    <div className="bg-[#2A2A2A] rounded-lg p-4 max-w-sm mx-auto shadow-[0_4px_6px_rgba(190,107,34,0.5)]">
      <div>
        <Image
          src={product.imageSrc || '/images/image.png'}
          alt={product.alt || `Image of ${product.name}`} 
          width={200}
          height={200}
          className="w-full object-cover mb-4"
        />
      </div>
      <div className="text-center">
        <h3 className="text-[#EAB308] text-lg font-bold">{product.name}</h3>
        <p className="text-[#BE6B22] text-sm">{product.description}</p>
      </div>
    </div>
  );
}