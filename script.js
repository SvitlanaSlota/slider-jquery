$(function () {
	const $slider = $('.card-slider');
	const cardWidth = $('.card').outerWidth(true);
	let position = 0;

	$('.nav-button.right').click(function () {
		const maxScroll = $slider[0].scrollWidth - $('.slider-container').width();
		if (position + cardWidth <= maxScroll) {
			position += cardWidth;
			$slider.css('transform', `translateX(-${position}px)`);
		}
	});

	$('.nav-button.left').click(function () {
		if (position - cardWidth >= 0) {
			position -= cardWidth;
			$slider.css('transform', `translateX(-${position}px)`);
		}
	});
});