'use client';

import Image from "next/image";
import { ProductCardProps } from "../types";
import './ProductCard.css';

export function ProductCard({id, title, price, currency='XAF', inStock, tags, imageUrl, onBuy}:ProductCardProps){
    const formatPrice = (price: number, currency: string) => {
        return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
        }).format(price);
    };
    return(
       <div className="product-card">
            <img src={imageUrl} alt={title} className="product-card__image"/>
            <h3 className="product-card__title">
                {title}
            </h3>
            <p className="product-card__price">
                {formatPrice(price, currency)}
            </p>
            <div className="product-card__stock">
        <span className={`product-card__stock-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
          {inStock ? 'En stock' : ' Rupture'}
        </span>
      </div>
      
      <div className="product-card__tags">
        {tags.map((tag, index) => (
          <span key={index} className="product-card__tag">
            #{tag}
          </span>
        ))}
      </div>
      
      {onBuy && (
        <button
          onClick={() => onBuy(id)}
          className="product-card__buy-btn"
          disabled={!inStock}
        >
          {inStock ? ' Acheter' : 'Indisponible'}
        </button>
      )}

    </div>
    );
}