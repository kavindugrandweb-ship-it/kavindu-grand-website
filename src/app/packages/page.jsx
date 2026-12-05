import Packages from '../../views/Packages'
import JsonLd from '../../components/JsonLd'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata('/packages')

export default function Page() {
  return <><JsonLd path="/packages" /><Packages /></>
}
