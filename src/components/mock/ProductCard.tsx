import React from 'react';
import { DominoTile } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';

interface ProductCardProps {
  tile: DominoTile;
  className?: string;
  style?: React.CSSProperties;
}

const ProductCard: React.FC<ProductCardProps> = ({ tile, className = '', style }) => (
  <div
    className={`bg-white overflow-hidden flex flex-col ${className}`}
    style={{
      borderRadius: 12,
      boxShadow: '0 2px 16px rgba(0,0,0,0.10)',
      ...style,
    }}
  >
    <div style={{ padding: '8px 14px 6px 10px' }}>
      <div
        className="font-semibold text-black truncate"
        style={{ fontSize: 13, lineHeight: '17px' }}
      >
        {tile.productName}
      </div>
      <div style={{ fontSize: 13, lineHeight: '17px', color: '#8E8E93', marginTop: 0 }}>
        {tile.price}
      </div>
    </div>
    <div className="flex-1 min-h-0 bg-white flex items-center justify-center">
      {getImageUrl(tile.image) ? (
        <img src={getImageUrl(tile.image)!} alt="" className="w-full h-full object-contain" />
      ) : (
        <div className="w-full h-full bg-gray-100" />
      )}
    </div>
  </div>
);

export default ProductCard;
