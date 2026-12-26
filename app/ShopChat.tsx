'use client';

// Client boundary: the provider holds React state and reaches the visitor's
// AI Wallet, and the popup calls this site's MCP route from the browser.

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPopup, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const SYSTEM =
  'You help visitors choose from this demo shop catalogue. Always call search_products '
  + 'before recommending anything, only recommend products the tool returned, and mention '
  + 'each price in USD. If nothing matches, say so and suggest a broader search. '
  + 'This is a demo catalogue; nothing can actually be bought here.';

function createClient() {
  // Public site key from .env.local (see .env.example). Without a real key the
  // chat can still connect through AI Wallet / OpenRouter sign-in, but free
  // answers and TensorPass sign-in stay off and the console warns.
  return new AiConnect({ siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY });
}

export function ShopChat() {
  const [client] = useState(createClient);
  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPopup
        system={SYSTEM}
        mcp="/api/mcp"
        suggestions={[
          'A power bank for travel under $60',
          'Something quiet for my desk',
          'Earbuds for calls on a budget',
        ]}
        toolLabels={{ search_products: 'Searching the catalogue' }}
        credit
      />
    </AiConnectProvider>
  );
}
