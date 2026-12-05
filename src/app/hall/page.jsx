import Hall from '../../views/Hall'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/hall')

export default function Page() {
  return <><JsonLd path="/hall" /><Hall /></>
}
