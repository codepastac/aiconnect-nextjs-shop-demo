import { PRODUCTS } from '../lib/catalog.ts';
import { ShopChat } from './ShopChat.tsx';

export default function HomePage() {
  return (
    <main className="wrap">
      <header>
        <p className="eyebrow">Next.js + TensorPass AI Connect demo</p>
        <h1>Ask the shop assistant</h1>
        <p className="lede">
          This is a small demo catalogue. Open the chat popup and ask for a product —
          the assistant searches this catalogue through a read-only MCP tool
          (<code>search_products</code>) before it answers, and the answer runs on
          your own AI account through AI Connect.
        </p>
        <p className="note">
          Try: “A power bank for travel under $60” or “Something quiet for my desk”.
          Prices are fictional and nothing here is for sale.
        </p>
      </header>

      <section aria-label="Demo catalogue" className="grid">
        {PRODUCTS.map((product) => (
          <article key={product.id} className="card">
            <p className="card-top">
              <span className="badge">{product.category}</span>
              <span className="price">${product.priceUsd}</span>
            </p>
            <h2>{product.name}</h2>
            <p>{product.blurb}</p>
          </article>
        ))}
      </section>

      <footer>
        <p>
          Built with <code>@tensorpass/aiconnect</code> and{' '}
          <code>@tensorpass/aiconnect-react</code>. MCP route: <code>/api/mcp</code>.
        </p>
      </footer>

      <ShopChat />
    </main>
  );
}
