const menuTabs = document.querySelectorAll('.menu-tab');
const dishCards = document.querySelectorAll('.dish-card');

menuTabs.forEach((tab) => {
	tab.addEventListener('click', () => {
		const category = tab.dataset.category;

		menuTabs.forEach((menuTab) => {
			const isActive = menuTab === tab;
			menuTab.classList.toggle('is-active', isActive);
			menuTab.setAttribute('aria-selected', isActive);
		});

		dishCards.forEach((card) => {
			card.classList.toggle('is-hidden', card.dataset.category !== category);
		});
	});
});

const reviewQuotes = [
	{
		quote: '"The jollof tastes like my grandmother\'s — smoky, not sweet. Exactly how it should be."',
		author: '— Ngozi A.'
	},
	{
		quote: '"Best suya in Suleja, hands down. I bring visitors here first, before anywhere else."',
		author: '— Tunde O.'
	},
	{
		quote: '"Warm service, generous plates, and flavors that keep me coming back."',
		author: '— Amina S.'
	}
];

const reviewQuote = document.querySelector('.review-quote');
const reviewAuthor = document.querySelector('.review-author');
const reviewDots = document.querySelectorAll('.review-dot');
const previousReview = document.querySelector('.review-arrow-previous');
const nextReview = document.querySelector('.review-arrow-next');
let activeReview = 0;

function showReview(index) {
	activeReview = (index + reviewQuotes.length) % reviewQuotes.length;
	reviewQuote.textContent = reviewQuotes[activeReview].quote;
	reviewAuthor.textContent = reviewQuotes[activeReview].author;

	reviewDots.forEach((dot, dotIndex) => {
		dot.setAttribute('aria-selected', dotIndex === activeReview);
	});
}

if (reviewQuote && reviewAuthor) {
	showReview(activeReview);

	previousReview.addEventListener('click', () => showReview(activeReview - 1));
	nextReview.addEventListener('click', () => showReview(activeReview + 1));

	reviewDots.forEach((dot, dotIndex) => {
		dot.addEventListener('click', () => showReview(dotIndex));
	});
}

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('.contact-status');

if (contactForm && contactStatus) {
	contactForm.addEventListener('submit', (event) => {
		event.preventDefault();
		contactStatus.textContent = 'Thanks - we will be in touch soon.';
		contactForm.reset();
	});
}
