import React from 'react'
import Image from 'next/image'
import { RoadMapItem, roadMapCardClasses } from './types'

export const RoadMapImageCard: React.FC<{ item: RoadMapItem }> = ({ item }) => (
  <li className={`bg-gray-025 overflow-hidden ${roadMapCardClasses}`}>
    <Image
      src={`/assets/products/${item.src}`}
      alt={item.alt || ''}
      width={600}
      height={320}
      className="w-full h-auto"
    />
  </li>
)

export default RoadMapImageCard
