import {createClient} from './client.mjs'
export const client = createClient()
export default {
  async search(query) {
    const rows = await client.search(query)
    return {data: rows.map((row,i)=>({...row,_id:'core-'+i}))}
  },
  async translate({article}) {
    return {data: await client.translate(article)}
  }
}
