import { TokenArt } from '../art/tokens'

/** Three tokens huddled together: a table of friends, for the key that makes one. */
export function TokenTrio() {
  return (
    <span dir="ltr" className="relative block h-24 w-28">
      <TokenArt id="camel" className="absolute bottom-3 left-0 size-14 -rotate-8" />
      <TokenArt id="pigeon" className="absolute right-0 bottom-3 size-14 rotate-8" />
      <TokenArt id="tuktuk" className="absolute inset-x-0 bottom-0 mx-auto size-17" />
    </span>
  )
}
