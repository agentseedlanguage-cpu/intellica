import { handle } from '../../../worker/range-api.js';
export const onRequest = (ctx) => handle({ request: ctx.request, env: ctx.env });
