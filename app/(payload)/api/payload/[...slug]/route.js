import config from '@payload-config';
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from '@payloadcms/next/routes';

const enabled = (handler) => (request, context) => process.env.PAYLOAD_CONTENT_ENABLED === 'true' && process.env.NODE_ENV !== 'production'
  ? handler(request, context) : new Response(null, { status: 404 });
export const GET = enabled(REST_GET(config));
export const POST = enabled(REST_POST(config));
export const DELETE = enabled(REST_DELETE(config));
export const PATCH = enabled(REST_PATCH(config));
export const PUT = enabled(REST_PUT(config));
export const OPTIONS = enabled(REST_OPTIONS(config));
