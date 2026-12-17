import { adapter } from '../server/http.js'
import { remote, service } from '../server/service.js'
const env = process.env
export default adapter(
  service(remote(env.GOOGLE_SCRIPT_URL || 'AKfycbxTDahhHoAfcwKtJLe8AHxpzSTp4MR_yRFsWHsBy16reWD2w_UC2wziHzfxaPlVmhO-zA', env.GOOGLE_SCRIPT_SECRET || ''), {
    local: false,
    password: env.ADMIN_PASSWORD || '',
    secret: env.SESSION_SECRET || '',
  }),
)
