import About from '../../views/About'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/about')

export default function Page() {
  return <><JsonLd path="/about" /><About /></>
}
