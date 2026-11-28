import { didResponse } from '../../worker/vc.js';
import { SECRETS } from '../../worker/secrets.js';
export const onRequest = (ctx) => didResponse({ request: ctx.request, env: { ...ctx.env, SECRETS } });
