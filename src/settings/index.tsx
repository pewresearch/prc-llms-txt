import { createRoot } from '@wordpress/element';

import App from './app';
import './style.scss';

const container = document.getElementById('prc-llms-txt-settings-admin');
if (container) {
	createRoot(container).render(<App />);
}
