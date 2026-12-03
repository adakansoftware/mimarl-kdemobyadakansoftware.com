import { contact } from '../lib/contact.ts'

if (contact.errors.length) {
  console.error('Contact configuration is incomplete. Release blocked:')
  for (const error of contact.errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log('Contact configuration is valid. External account ownership and delivery still require manual verification.')
}
