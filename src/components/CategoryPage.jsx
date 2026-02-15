import { useParams, Link } from 'react-router-dom';
import ProductList from './ProductList';
import { useCart } from '../context/CartContext';

function CategoryPage({ products }) {
  const { category } = useParams();
  const { addToCart } = useCart();

  const filteredProducts = products.filter(p =>
    p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h2>{category} Products</h2>

      {filteredProducts.length === 0 ? (
        <div>
          <p>No products found in this category</p>
          <Link to="/">Back to Home</Link>
        </div>
      ) : (
        <ProductList 
          products={filteredProducts}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export default CategoryPage;
