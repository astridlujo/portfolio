import { type SchemaTypeDefinition } from 'sanity'
import profile from './profile'
import education from './education'
import navigation from './navigation'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profile,
    // project,
    // skill,
    // experience,
    education,
    // achievement,
    // service,
    // contact,
    // siteSettings,
    navigation,
  ],
}
