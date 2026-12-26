// Stateless MCP server on this site's own origin at /api/mcp.
// One read-only tool: search_products over the sample catalogue in lib/catalog.ts.
// Each POST builds a fresh McpServer + transport with no session id, following
// the pattern in TensorPass's official Next.js example (written fresh here).

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { searchProducts } from '../../../lib/catalog.ts';

const MAX_BODY_BYTES = 16_384;

function shopServer(): McpServer {
  const server = new McpServer({ name: 'aiconnect-shop-demo', version: '0.1.0' });
  server.registerTool(
    'search_products',
    {
      title: 'Search the catalogue',
      description:
        'Find products in this demo shop catalogue. Send only the filters the visitor named: '
        + 'free-text query words, a category, and/or a maximum price in USD. With no arguments '
        + 'it lists every product. Returns JSON with id, name, category, priceUsd, blurb and tags. '
        + 'An empty list means nothing matched; relax a filter and try again.',
      inputSchema: {
        query: z.string().max(120).optional()
          .describe('Words from a product name or need, e.g. "power bank" or "quiet keyboard".'),
        category: z.enum(['audio', 'power', 'desk', 'carry']).optional()
          .describe('Product category. Leave out for any category.'),
        maxPriceUsd: z.number().positive().max(10_000).optional()
          .describe('Highest price in USD the visitor will pay. Leave out for any price.'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, category, maxPriceUsd }) => ({
      content: [{
        type: 'text' as const,
        text: JSON.stringify(searchProducts({ query, category, maxPriceUsd })),
      }],
    }),
  );
  return server;
}

export async function POST(request: Request): Promise<Response> {
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await shopServer().connect(transport);
  return transport.handleRequest(request);
}

function methodNotAllowed(): Response {
  return Response.json(
    { error: 'Method not allowed' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
