class GyCollectionControls extends HTMLElement {
  constructor() {
    super();
    this.storageKey = 'gyCollectionView';
    this.onDocumentPointerDown = this.onDocumentPointerDown.bind(this);
    this.onDocumentKeyDown = this.onDocumentKeyDown.bind(this);
  }

  connectedCallback() {
    this.grid = this.closest('#ProductGridContainer')?.querySelector('[data-collection-view]');
    this.viewButtons = Array.from(this.querySelectorAll('[data-gy-view]'));
    this.sortDetails = this.querySelector('[data-gy-sort-details]');
    this.filterButton = this.querySelector('[data-gy-open-filters]');
    this.status = this.querySelector('[data-gy-view-status]');

    this.viewButtons.forEach((button) => {
      button.addEventListener('click', () => this.setView(button.dataset.gyView, true));
    });

    this.filterButton?.addEventListener('click', () => {
      document.querySelector('#main-collection-filters .mobile-facets__open-wrapper')?.click();
    });

    this.sortDetails?.addEventListener('toggle', () => {
      this.sortDetails.querySelector('summary')?.setAttribute('aria-expanded', this.sortDetails.open.toString());
    });

    document.addEventListener('pointerdown', this.onDocumentPointerDown);
    document.addEventListener('keydown', this.onDocumentKeyDown);

    let preferredView = 'grid';
    try {
      preferredView = localStorage.getItem(this.storageKey) || 'grid';
    } catch (error) {
      preferredView = 'grid';
    }
    this.setView(preferredView, false);
  }

  disconnectedCallback() {
    document.removeEventListener('pointerdown', this.onDocumentPointerDown);
    document.removeEventListener('keydown', this.onDocumentKeyDown);
  }

  setView(view, persist) {
    if (!this.grid || !['grid', 'list'].includes(view)) return;
    this.grid.classList.toggle('gy-collection-products--grid', view === 'grid');
    this.grid.classList.toggle('gy-collection-products--list', view === 'list');
    this.grid.dataset.collectionView = view;
    this.viewButtons.forEach((button) => button.setAttribute('aria-pressed', (button.dataset.gyView === view).toString()));
    if (this.status) this.status.textContent = view === 'list' ? this.dataset.listStatus : this.dataset.gridStatus;
    if (persist) {
      try {
        localStorage.setItem(this.storageKey, view);
      } catch (error) {
        return;
      }
    }
  }

  onDocumentPointerDown(event) {
    if (this.sortDetails?.open && !this.sortDetails.contains(event.target)) this.sortDetails.removeAttribute('open');
  }

  onDocumentKeyDown(event) {
    if (event.key === 'Escape' && this.sortDetails?.open) {
      this.sortDetails.removeAttribute('open');
      this.sortDetails.querySelector('summary')?.focus();
    }
  }
}

if (!customElements.get('gy-collection-controls')) customElements.define('gy-collection-controls', GyCollectionControls);
