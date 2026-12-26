# AI Connect Next.js Shop Demo

A small Next.js (App Router, TypeScript) demo built with
[TensorPass AI Connect](https://github.com/tensorpass/aiconnect). A chat popup
(`AiChatPopup` inside `AiConnectProvider`) answers product questions by calling
this site's own read-only MCP tool, `search_products`, served from `/api/mcp`.
The answer runs on the visitor's own AI account through AI Connect — the site
holds no AI provider key and pays nothing per answer.

The catalogue is original and fictional: 12 tech-accessory products with made-up
names and prices in `lib/catalog.ts`. Nothing here is for sale. The code was
written for this demo following the official packages' documented API and the
shape of TensorPass's Next.js example; no example code or catalogue was copied.

## How it works

- `app/page.tsx` — server-rendered catalogue page.
- `app/ShopChat.tsx` — client boundary. Builds one `AiConnect` client with the
  public site key from `NEXT_PUBLIC_TENSORPASS_SITE_KEY`, wraps the popup in
  `AiConnectProvider`, and points the popup at `mcp="/api/mcp"` with a system
  prompt that requires searching before recommending.
- `app/api/mcp/route.ts` — stateless MCP server (fresh `McpServer` +
  `WebStandardStreamableHTTPServerTransport` per POST, no session id, 16 KB
  body cap). One tool:
  - `search_products({ query?, category?, maxPriceUsd? })` — read-only
    (`readOnlyHint: true`), returns matching products as JSON.
- `lib/catalog.ts` — the sample catalogue and the pure search function.
- `lib/catalog.test.ts` — unit tests for the search filters.

## Setup

Requirements: Node.js 20+ (built and tested on Node 24) and npm.

```bash
npm install
cp .env.example .env.local   # then paste your site key (see below)
npm run dev                  # http://localhost:3000
```

### Site key (needed for a real chat answer)

Every AI Connect site needs a public TensorPass site key (`tpk_...`). It is
public by design and belongs in the page code, but you create it after signing
in to TensorPass yourself:

1. Sign in at <https://plan.tensorpass.app/sites> and create a key for your
   domain (for local testing the key also works on `http://localhost`), or run
   `npx @tensorpass/aiconnect site-key your-domain.example` and sign in in the
   browser it opens.
2. Put it in `.env.local`:
   `NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...`
3. Restart `npm run dev`.

Without a real key the page and the MCP tool still run, and a visitor can
connect through AI Wallet or OpenRouter sign-in, but TensorPass sign-in and
free answers stay off and the browser console warns the key is missing.
To get an actual answer you also need AI Wallet installed with an AI account
connected, a web sign-in, or the free answers a valid site key enables.

Never commit `.env.local` (it is gitignored) and never put a provider API key
anywhere in this project — AI Connect does not need one.

## Try it

1. Open <http://localhost:3000>.
2. Click the chat popup button.
3. Ask one of the suggestions, e.g. “A power bank for travel under $60”.
4. The assistant should call `search_products` (shown as “Searching the
   catalogue”) and only recommend products the tool returned, with prices.

## Screenshot / recording for sharing

- Run the app with a real site key, ask a suggestion question, and wait for the
  answer that shows the tool call.
- Screenshot the page with the popup open showing the question, the
  “Searching the catalogue” step, and the answer naming real catalogue items.
- Save it as `docs/screenshot.png` and link it here, or attach a short screen
  recording to the repository description. Do not fake this step: only share a
  screenshot of an answer you actually received.

## Tests and build

```bash
npm test        # catalogue search unit tests (node --test)
npm run build   # production build + type check
```

Verified locally during development: unit tests pass, `tsc --noEmit` is clean,
`next build` succeeds, the home page serves 200, and `/api/mcp` answers MCP
`initialize`, `tools/list` and a `search_products` call with the expected
products. A live chat answer was **not** verified, because that needs the site
owner's own TensorPass site key and AI account.

## Honest notes

- This is a learning/demo project, not a production shop: no cart, checkout,
  accounts, database or real inventory.
- The MCP route is unauthenticated by design because it only reads the public
  sample catalogue. A real shop should add rate limiting and keep private data
  out of tool results.
- Search is simple keyword matching over name/blurb/tags, not semantic search.
- React 19+ is required by `@tensorpass/aiconnect-react`.

## Credit

Built by Emmanuel Adesegun ([@codepastac](https://github.com/codepastac)) with
[TensorPass AI Connect](https://github.com/tensorpass/aiconnect)
(`@tensorpass/aiconnect`, `@tensorpass/aiconnect-react`).
