class GyRecommendationCarousel extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized === 'true') return;

    this.viewport = this.querySelector('[data-gy-recommendation-viewport]');
    this.controls = this.querySelector('[data-gy-recommendation-controls]');
    this.previousButton = this.querySelector('[data-gy-recommendation-previous]');
    this.nextButton = this.querySelector('[data-gy-recommendation-next]');

    if (!this.viewport || !this.controls || !this.previousButton || !this.nextButton) return;

    this.dataset.initialized = 'true';
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.handleScroll = () => this.queueUpdate();
    this.handleKeydown = (event) => this.onKeydown(event);
    this.handlePrevious = () => this.scrollPage(-1);
    this.handleNext = () => this.scrollPage(1);

    this.viewport.addEventListener('scroll', this.handleScroll, { passive: true });
    this.viewport.addEventListener('keydown', this.handleKeydown);
    this.previousButton.addEventListener('click', this.handlePrevious);
    this.nextButton.addEventListener('click', this.handleNext);

    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(() => this.queueUpdate());
      this.resizeObserver.observe(this.viewport);
    } else {
      this.handleResize = () => this.queueUpdate();
      window.addEventListener('resize', this.handleResize, { passive: true });
    }

    this.queueUpdate();
  }

  disconnectedCallback() {
    this.viewport?.removeEventListener('scroll', this.handleScroll);
    this.viewport?.removeEventListener('keydown', this.handleKeydown);
    this.previousButton?.removeEventListener('click', this.handlePrevious);
    this.nextButton?.removeEventListener('click', this.handleNext);
    if (this.handleResize) window.removeEventListener('resize', this.handleResize);
    this.resizeObserver?.disconnect();
    if (this.updateFrame) cancelAnimationFrame(this.updateFrame);
  }

  queueUpdate() {
    if (this.updateFrame) return;
    this.updateFrame = requestAnimationFrame(() => {
      this.updateFrame = null;
      this.updateControls();
    });
  }

  updateControls() {
    const maximum = Math.max(0, this.viewport.scrollWidth - this.viewport.clientWidth);
    const position = Math.abs(this.viewport.scrollLeft);
    const canScroll = maximum > 2;

    this.controls.hidden = !canScroll;
    this.previousButton.disabled = !canScroll || position <= 2;
    this.nextButton.disabled = !canScroll || position >= maximum - 2;
  }

  scrollPage(direction) {
    this.viewport.scrollBy({
      left: direction * this.viewport.clientWidth,
      behavior: this.reducedMotion.matches ? 'auto' : 'smooth',
    });
  }

  onKeydown(event) {
    if (event.target !== this.viewport) return;

    if (event.key === 'ArrowLeft') this.scrollPage(-1);
    else if (event.key === 'ArrowRight') this.scrollPage(1);
    else if (event.key === 'Home') {
      this.viewport.scrollTo({ left: 0, behavior: this.reducedMotion.matches ? 'auto' : 'smooth' });
    } else if (event.key === 'End') {
      this.viewport.scrollTo({
        left: this.viewport.scrollWidth,
        behavior: this.reducedMotion.matches ? 'auto' : 'smooth',
      });
    } else return;

    event.preventDefault();
  }
}

if (!customElements.get('gy-recommendation-carousel')) {
  customElements.define('gy-recommendation-carousel', GyRecommendationCarousel);
}
