import { Tilt } from './fx.jsx'

/**
 * A signed portrait. Gilt fillet, dark reveal, the hand written across the rail.
 * Not a card — a frame you would hang.
 */
export default function SignatureFrame({ src, alt, sign, tilt = false }) {
  const frame = (
    <figure className="sig-frame mx-auto w-full max-w-[22rem]">
      <div className="sig-reveal">
        <img src={src} alt={alt} className="sig-photo" decoding="async" />
      </div>
      <figcaption className="sig-sign" aria-hidden="true">
        {sign}
      </figcaption>
    </figure>
  )

  if (!tilt) return frame
  return <Tilt className="block w-full">{frame}</Tilt>
}
