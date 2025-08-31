import Modal from '../shared/Modal';

const CategoryViewModal = ({ isOpen, onClose, categoryName, products, onProductClick }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`All Products in ${categoryName}`}>
      <div className="max-h-[60vh] overflow-y-auto p-2">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div 
              key={product._id} 
              onClick={() => onProductClick(product)} 
              className="border rounded-xl p-3 text-center cursor-pointer hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <img 
                src={product.image || 'https://placehold.co/100'} 
                alt={product.name} 
                className="w-full h-24 object-cover rounded-lg mb-2" 
              />
              <div>
                {/* --- START: Notun Change --- */}
                {/* Ekhane 'title' attribute add kora hoyeche jate hover korle puro naam ta dekhay */}
                <h3 
                  className="text-sm font-medium text-slate-800 line-clamp-2" 
                  title={product.name}
                >
                  {product.name}
                </h3>
                {/* --- END: Notun Change --- */}
                <p className="text-xs text-slate-500 mt-1">₹{product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default CategoryViewModal;
