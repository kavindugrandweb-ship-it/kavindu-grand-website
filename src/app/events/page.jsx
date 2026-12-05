import Events from '../../views/Events'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/events')

export default function Page() {
  return <><JsonLd path="/events" /><Events /></>
}
