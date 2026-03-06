import sheet from './CardItem.css' with { type: 'css' };

const template = document.createElement('template');
template.setHTMLUnsafe(/* html */`
  <div class="card-number"></div>
  <span class="card-category"></span>
  <h1 class="card-name"></h1>
  <div class="card-problem">
    <strong>Problema que resuelve</strong>
    <span class="problem-text"></span>
  </div>
  <p class="card-desc"></p>
`);

export class CardItem extends HTMLElement {
  static get observedAttributes() {
    return ['id', 'name', 'category', 'problem', 'description', 'type'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [sheet];
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const num = this.getAttribute('id')?.padStart(2, '0') || '00';
    const name = this.getAttribute('name') || '';
    const cat = this.getAttribute('category') || '';
    const catLabel = cat.charAt(0).toUpperCase() + cat.slice(1);
    const problem = this.getAttribute('problem') || '';
    const desc = this.getAttribute('description') || '';
    const type = this.getAttribute('type') || 'prog';

    const accent = type === 'prog' ? 'var(--prog, #c8f542)' : 'var(--ui, #ff6b35)';
    this.style.setProperty('--card-accent', accent);

    this.shadowRoot.querySelector('.card-number').textContent = num;
    this.shadowRoot.querySelector('.card-category').textContent = catLabel;
    this.shadowRoot.querySelector('.card-category').className = `card-category cat-${cat}`;
    this.shadowRoot.querySelector('.card-name').textContent = name;
    this.shadowRoot.querySelector('.problem-text').textContent = problem;
    this.shadowRoot.querySelector('.card-desc').textContent = desc;
  }
}

customElements.define('card-item', CardItem);
