import Product from '../models/productModel.js';


const getProducts = async (req, res) => {
  const products = await Product.find({ user: req.user._id });
  res.json(products);
};
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        // Check if the product belongs to the logged-in user
        if (product.user.toString() !== req.user._id.toString()) {
            res.status(403); // Forbidden
            throw new Error('Not authorized to view this product');
        }
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
};
const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        // User ownership check
        if (product.user.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to delete this product');
        }

        await product.deleteOne(); // Notun Mongoose version e remove() er bodole deleteOne()
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
};
const createProduct = async (req, res) => {
  // Notun 'category' field ta request body theke neoa hocche
  const { name, price, stock, image, category } = req.body;
  
  const product = new Product({
    name,
    price,
    stock,
    image,
    category, // <-- category ekhane add kora hocche
    user: req.user._id,
  });
  
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

const updateProduct = async (req, res) => {
    const { name, price, stock, image, category } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        // ... ownership check ...

        product.name = name || product.name;
        product.price = price || product.price;
        product.stock = stock || product.stock;
        product.image = image || product.image;
        product.category = category || product.category; // <-- category update kora hocche

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };