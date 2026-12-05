import Contact from '../../views/Contact'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/contact')

export default function Page() {
  return <><JsonLd path="/contact" /><Contact /></>
}
