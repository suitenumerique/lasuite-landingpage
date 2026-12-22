import React from 'react'
import Image from 'next/image'
import classNames from 'classnames'
import { RoadMapItem, roadMapCardClasses } from './types'

const ImplementedIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="h-[1.45em] w-[1.45em] shrink-0"
  >
    <circle cx="12" cy="12" r="12" fill="currentColor" />
    <path
      d="m6.5 12.5 3.8 3.8 7.2-8"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * The text sits over the empty area of the illustration while the card is wide
 * enough for it. The container query is in em, so enlarging the text alone
 * moves it above the illustration instead of covering it.
 */
export const RoadMapCard: React.FC<{ item: RoadMapItem }> = ({ item }) => {
  const isBrand = item.variant === 'brand'

  return (
    <li
      className={classNames(
        roadMapCardClasses,
        'relative flex flex-col overflow-hidden [container-type:inline-size]',
        'font-bold leading-snug text-sm sm:text-lg md:text-base lg:text-xl [@media(min-width:1240px)]:text-2xl',
        isBrand ? 'bg-brand-550' : 'bg-gray-025'
      )}
    >
      <div className="flex flex-col justify-between gap-2 px-[4.2%] py-[3.5%] [@container(min-width:19.5em)]:absolute [@container(min-width:19.5em)]:inset-0">
        <h4
          className={isBrand ? 'text-white' : 'text-gray-850'}
          style={{ maxWidth: item.titleWidth }}
        >
          {item.title}
        </h4>
        {item.status && (
          <p className="flex items-center gap-[0.35em] text-[0.83em] text-[#367664]">
            <ImplementedIcon />
            {item.status}
          </p>
        )}
      </div>
      {item.src && (
        <Image
          src={`/assets/products/${item.src}`}
          alt=""
          width={600}
          height={300}
          className="mt-auto w-full h-auto"
        />
      )}
    </li>
  )
}

export default RoadMapCard
