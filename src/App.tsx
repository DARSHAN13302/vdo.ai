import { useEffect } from 'react';

const CANONICAL_APP_URL = 'https://vidscope-ai-al7ecb.v2.appdeploy.ai/';

/**
 * Vercel entry bridge.
 *
 * The full VDO.ai client uses the private @appdeploy/client runtime module,
 * which AppDeploy injects during its own builds and which is not published as
 * an installable npm dependency. Keep that full application on its canonical
 * AppDeploy origin so its authentication, API transport and backend remain
 * first-party and same-origin. This lightweight Vercel entry point forwards
 * visitors there instead of shipping a fake SDK implementation.
 */
export default function App() {
  useEffect(() => {
    window.location.replace(CANONICAL_APP_URL);
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        background: '#080d17',
        color: '#e8eef8',
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center'
      }}
    >
      <section>
        <h1>Opening VDO.ai</h1>
        <p>
          Redirecting to the live media-analysis workspace. If navigation does
          not start automatically, use the link below.
        </p>
        <a
          href={CANONICAL_APP_URL}
          style={{ color: '#8cc8ff', textDecoration: 'underline' }}
        >
          Continue to VDO.ai
        </a>
      </section>
    </main>
  );
}
