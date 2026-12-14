import config from '@payload-config';
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from '@payloadcms/next/routes';
import { payloadEnabled } from '../../../../../cms/runtime.js';

const enabled = (handler) => async (request, context) => {
  if (!payloadEnabled()) return new Response(null, { status: 404 });
  const { slug } = await context.params;
  // Bootstrap is private; reset emails are disabled until a mail provider is configured.
  if (process.env.NODE_ENV === 'production' && slug?.[0] === 'editors' && ['first-register', 'forgot-password', 'reset-password'].includes(slug?.[1])) return new Response(null, { status: 404 });
  return handler(request, context);
};
export const GET = enabled(REST_GET(config));
export const POST = enabled(REST_POST(config));
export const DELETE = enabled(REST_DELETE(config));
export const PATCH = enabled(REST_PATCH(config));
export const PUT = enabled(REST_PUT(config));
export const OPTIONS = enabled(REST_OPTIONS(config));
