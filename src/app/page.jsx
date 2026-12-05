import Home from '../views/Home'
import JsonLd from '../components/JsonLd'
import { pageMetadata } from '../lib/metadata'

export const metadata = pageMetadata('/')

export default function Page() {
  return <><JsonLd path="/" /><Home /></>
}
