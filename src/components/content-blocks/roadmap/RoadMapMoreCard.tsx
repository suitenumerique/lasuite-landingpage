import React from 'react'
import { RoadMapItem, roadMapCardClasses } from './types'

const labelClasses =
  'text-gray-850 font-bold text-base md:text-2xl z-10 relative text-center md:text-left'

export const RoadMapMoreCard: React.FC<{ item: RoadMapItem }> = ({ item }) => (
  <li
    className={`md:col-span-2 bg-gray-025 overflow-hidden ${roadMapCardClasses} flex flex-col justify-center md:flex-row md:justify-between items-center min-h-24 px-6 py-4 relative`}
  >
    {item.title ? (
      <h4 className={labelClasses}>{item.title}</h4>
    ) : (
      <span className={labelClasses}>{item.alt}</span>
    )}
    {item.src && (
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-30 md:opacity-100"
        style={{
          backgroundImage: `url(/assets/products/${item.src})`,
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain',
          transform: 'scale(3.5)',
        }}
      />
    )}
  </li>
)

export default RoadMapMoreCard
