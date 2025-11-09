import { Trash2 } from 'lucide-react';

const Cart = ({ item, onRemove, loading }) => {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <img
        src={item.product.image || 'https://via.placeholder.com/100'}
        alt={item.product.name}
        className="w-24 h-24 object-cover rounded-md"
      />
      
      <div className="flex-1">
        <h3 className="font-semibold text-lg text-gray-800">
          {item.product.name}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {item.product.description?.substring(0, 80)}
          {item.product.description?.length > 80 ? '...' : ''}
        </p>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Quantity: <span className="font-semibold text-gray-800">{item.quantity}</span>
            </span>
            <span className="text-lg font-bold text-blue-600">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
          
          <button
            onClick={() => onRemove(item.id)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
          >
            <Trash2 size={18} />
            <span className="text-sm font-medium">Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;