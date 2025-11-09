import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';



const ProductCard = ({ product, onAddToCart }) => {
  const imageUrl = product.image
    ? (product.image.startsWith('http') 
        ? product.image 
        : `http://localhost:8000${product.image}`)
    : 'https://via.placeholder.com/300x300?text=No+Image';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <Link to={`/product/${product.id}`}>
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${parseFloat(product.price).toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(product.id)}
            disabled={!product.in_stock}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              product.in_stock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={18} />
            {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
        <div className="mt-2 text-sm text-gray-500">
          <span className="bg-gray-100 px-2 py-1 rounded">
            {product.category_name}
          </span>
          {product.in_stock && (
            <span className="ml-2">Stock: {product.stock}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;