import Gallery from '../../views/Gallery'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/gallery')

export default function Page() {
  return <><JsonLd path="/gallery" /><Gallery /></>
}
