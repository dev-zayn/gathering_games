import { Bald } from './Bald'
import { Bun } from './Bun'
import { Cap } from './Cap'
import { Fota } from './Fota'
import { Hijab } from './Hijab'
import { Parted } from './Parted'
import { Shemagh } from './Shemagh'
import { Sidara } from './Sidara'
import { Spiky } from './Spiky'
import { Taqiya } from './Taqiya'
import type { WearProps } from './types'

/** Whatever the look wears on its head, in one of its two layers. */
export function Wear(props: WearProps) {
  switch (props.look.head) {
    case 'shemagh':
      return <Shemagh {...props} />
    case 'hijab':
      return <Hijab {...props} />
    case 'cap':
      return <Cap {...props} />
    case 'bald':
      return <Bald {...props} />
    case 'bun':
      return <Bun {...props} />
    case 'parted':
      return <Parted {...props} />
    case 'taqiya':
      return <Taqiya {...props} />
    case 'spiky':
      return <Spiky {...props} />
    case 'sidara':
      return <Sidara {...props} />
    case 'fota':
      return <Fota {...props} />
  }
}
