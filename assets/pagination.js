/**
 *  @class
 *  @function Pagination
 */

if (!customElements.get('pagination')) {
	class Pagination extends HTMLElement {
	   constructor() {
		   super();
		   const id = this.dataset.section;
	   this.button = this.querySelector('.load-more');
		   this.grid = document.querySelector('[data-id='+id+']');
	 this.animations_enabled = document.body.classList.contains('animations-true') && typeof gsap !== 'undefined';
		   this.nextLink = this.querySelector('.pagination-next-link');
	 }
	   connectedCallback() {
		   if ( this.classList.contains('pagination-type--loadmore') ) {
			   this.loadMore();
		   }
		   if ( this.classList.contains('pagination-type--infinite') ) {
			   this.infinite();
		   }
	   }
	   loadMore() {
		   let base = this;
		   this.button.addEventListener('click', function() {
			   base.loadProducts();
			   this.blur();
			   return false;
		   });
	   }
	   infinite() {
		   let base = this;
		   base.observer = new IntersectionObserver(function(entries) {
			   if (entries[0].intersectionRatio === 1) {
		   base.loadProducts();
		 }
	   }, {
		 threshold: [0, 1]
	   });
	   base.observer.observe(base);
	   }
	   loadProducts() {
		   let base = this,
				   url = base.nextLink ? base.nextLink.href : '';
		   if ( base.getAttribute('loading') || !url ) {
			   if (!url && base.button) {
				   base.button.classList.add('visually-hidden');
			   }
			   if (!url && base.observer) {
				   base.observer.unobserve(base);
			   }
			   return;
		   }
		   base.setAttribute('loading', true);
		   fetch(url)
		 .then(response => response.text())
		 .then((responseText) => {
		   const html = responseText;
				   base.renderProducts(html);
		 });
	   }
	   renderProducts(html) {
		   let base = this,
				   parsed = new DOMParser().parseFromString(html, 'text/html'),
				   grid_to_replace = parsed.getElementById('product-grid');

		   if ( ! grid_to_replace ) {
			   if ( base.observer ) {
				   base.observer.unobserve(base);
			   }
			   base.removeAttribute('loading');
			   if ( base.button ) {
				   base.button.classList.add('visually-hidden');
			   }
			   return;
		   }
		   let products = grid_to_replace.querySelectorAll('.column');

		   for (var i = 0; i < products.length; i++) {
			   this.grid.appendChild(products[i]);
		   }
		   const fetchedPagination = parsed.querySelector('pagination-theme');
		   const fetchedNextLink = fetchedPagination ? fetchedPagination.querySelector('.pagination-next-link') : null;
		   if (fetchedNextLink) {
			   base.nextLink.href = fetchedNextLink.href;
		   } else {
			   base.nextLink = null;
			   if ( base.observer ) {
				   base.observer.unobserve(base);
			   }
			   if ( base.button ) {
				   base.button.classList.add('visually-hidden');
			   }
		   }
		   if (this.animations_enabled) {
	   gsap.set(products, {
		 opacity: 0,
		 y: 30
	   });
	   gsap.to(products, {
		 duration: 0.5,
		 y: 0,
		 opacity: 1,
		 stagger: 0.05,
		 onComplete: function () {
		   base.removeAttribute('loading');
		 }
	   });
	 } else {
	   base.removeAttribute('loading');
	 }
	   }
   }
   customElements.define('pagination-theme', Pagination);
}
