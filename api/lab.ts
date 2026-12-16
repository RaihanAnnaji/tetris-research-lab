import { adapter } from '../server/http.js'
import { remote, service } from '../server/service.js'
const env = process.env
export default adapter(
  service(remote(env.GOOGLE_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbzeI4zHAftveCEop6EOFyvbYy7pogh6iIsoAMM8rTYt6CCE2BcmXBmtt3jvAFublJ4t2A/exec', env.GOOGLE_SCRIPT_SECRET || 'terserahaku'), {
    local: false,
    password: env.ADMIN_PASSWORD || 'blablablablabl',
    secret: env.SESSION_SECRET || 'blablablablablablablablablablabl',
  }),
)
