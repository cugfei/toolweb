import { createRoot } from 'react-dom/client';
import { addCollection } from '@iconify/react/dist/offline';
import 'tailwindcss/tailwind.css';
import App from 'components/App';
import { iconCollections } from 'assets/icons';

// Icons are bundled locally (see scripts/build-icons.mjs) so the app works
// fully offline — the default @iconify/react build fetches from api.iconify.design.
for (const collection of Object.values(iconCollections)) {
  addCollection(collection);
}

const container = document.getElementById('root') as HTMLDivElement;
const root = createRoot(container);

root.render(<App />);
