import { Link } from 'react-router-dom';
import { Icon } from '../svg/Icons';
import Button from '../ui/Button';
import { products } from '../../data/products';
import { getSolutionImage } from '../../data/images';

const featuredIds = [
  'home-lifts',
  'mrl-elevators',
  'commercial-lifts',
  'capsule-lifts',
];

export default function SolutionsPreview() {
  const featured = featuredIds
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);
  return (
    <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <div className="solutions-heading">
          <div>
            <span className="eyebrow">Our Solutions</span>
            <h2 id="solutions-title">Elevator solutions for every need</h2>
            <p>Reliable vertical mobility solutions, thoughtfully engineered for every building environment.</p>
          </div>
          <Button to="/solutions" variant="outline" icon="arrow-right">View All Solutions</Button>
        </div>
        <div className="solutions-grid">
          {featured.map(product => product && (
            <article className="product-card" key={product.id}>
              <img className="product-card-image" src={getSolutionImage(product.id).contentImage} alt={`${product.title} - premium MTB Lifts installation`} loading="lazy" />
              <div className="product-card-overlay" />
              <div className="product-card-body">
                <h3 className="product-card-title">{product.title}</h3>
                <p className="product-card-text">{product.short}</p>
                {product.id === 'home-lifts' ? (
                  <Link to="/solutions/home-lifts" className="solution-arrow" aria-label={`Explore ${product.title}`}><Icon name="arrow-right" size={19} /></Link>
                ) : product.id === 'commercial-lifts' ? (
                  <Link to="/solutions/commercial-lifts" className="solution-arrow" aria-label={`Explore ${product.title}`}><Icon name="arrow-right" size={19} /></Link>
                ) : product.id === 'mrl-elevators' ? (
                  <Link to="/solutions/mrl-elevators" className="solution-arrow" aria-label={`Explore ${product.title}`}><Icon name="arrow-right" size={19} /></Link>
                ) : product.id === 'capsule-lifts' ? (
                  <Link to="/solutions/capsule-lifts" className="solution-arrow" aria-label={`Explore ${product.title}`}><Icon name="arrow-right" size={19} /></Link>
                ) : (
                  <Link to={`/solutions#${product.id}`} className="solution-arrow" aria-label={`Explore ${product.title}`}><Icon name="arrow-right" size={19} /></Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
