import './components/CardItem.js';
import './components/SiteLogo.js';

import progData from './data/patterns.prog.json' with { type: 'json' };
import uiData from './data/patterns.ui.json' with { type: 'json' };

import { renderHeader, renderTabs, renderSections } from './modules/render.js';
import { switchTab } from './modules/tabs.js';
import { registerEvents } from './modules/events.js';

const sections = { prog: progData, ui: uiData };

renderHeader(sections);
renderTabs(sections);
renderSections(sections);
registerEvents();
switchTab('prog');

document.documentElement.style.visibility = '';
