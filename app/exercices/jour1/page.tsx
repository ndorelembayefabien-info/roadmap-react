'use client';

import { UserCard } from '../../components/UserCard';
import { ProductCard } from '../../components/ProductCard';
import './page.css';
import "tailwindcss"

export default function Jour1Page() {
  const products = [
    {
      id: '1',
      title: 'MacBook Pro M3',
      price: 2500,
      currency: 'USD' as const,
      inStock: true,
      tags: ['informatique', 'apple', 'pro'],
      imageUrl: 'https://picsum.photos/300/200?random=1'
    },
    {
      id: '2',
      title: 'Cours JavaScript',
      price: 15000,
      currency: 'XAF' as const,
      inStock: true,
      tags: ['formation', 'javascript', 'développement'],
      imageUrl: 'https://picsum.photos/300/200?random=2'
    },
    {
      id: '3',
      title: 'Casque Audio Sony',
      price: 120,
      currency: 'EUR' as const,
      inStock: false,
      tags: ['audio', 'sony', 'wireless'],
      imageUrl: 'https://picsum.photos/300/200?random=3'
    },
    {
      id: '4',
      title: 'Casque Audio Sony',
      price: 120,
      currency: 'EUR' as const,
      inStock: false,
      tags: ['audio', 'sony', 'wireless'],
      imageUrl: 'https://picsum.photos/300/200?random=4'
    }
  ];

  const handleBuy = (productId: string) => {
    console.log(`Produit ${productId} acheté !`);
    alert(` Vous avez acheté le produit ${productId}`);
  };

  return (
    <div className="jour1-container">
      <h1 className="jour1-title"> Exercices - Jour 1</h1>
      
      <section className="jour1-section">
        <h2 className="jour1-section-title"> UserCard</h2>
        <div className="jour1-users-grid">
          <UserCard name="Fabien" age={21} isStudent={true} />
          <UserCard name="Marie" age={28} isStudent={false} />
          <UserCard name="Jean" age={35} isStudent={false} />
          <UserCard name="Yaaya" age={19} isStudent={true} />
        </div>
      </section>

      <section className="jour1-section">
        <h2 className="jour1-section-title"> ProductCard</h2>
        <div className="jour1-products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product} // avec spread
              /* Sans spread: 
              title={product.title}
              price={product.price}
             ... toutes les autres props */
              onBuy={handleBuy}
            />
          ))}
        </div>
      </section>
    </div>
  );
}