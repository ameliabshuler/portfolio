// Click (or press Enter/Space on) any case-study image to view it full screen.
// Arrow keys or the side buttons step through the page's images; Esc, the close
// button or a click on the backdrop closes it. Placeholder and decorative images
// (empty alt) are skipped.
(function () {
	var images = Array.prototype.filter.call(
		document.querySelectorAll('main.deck img'),
		function (img) {
			return img.getAttribute('alt') && img.src.indexOf('Cover-Placeholder') === -1;
		}
	);
	if (!images.length) return;

	// build the modal once
	var box = document.createElement('div');
	box.className = 'lightbox';
	box.setAttribute('role', 'dialog');
	box.setAttribute('aria-modal', 'true');
	box.setAttribute('aria-label', 'Image viewer');
	box.hidden = true;
	box.innerHTML =
		'<button type="button" class="lightbox-close" aria-label="Close image viewer">&times;</button>' +
		'<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image">&lsaquo;</button>' +
		'<figure class="lightbox-figure">' +
			'<img class="lightbox-img" alt="">' +
			'<figcaption class="lightbox-caption"></figcaption>' +
		'</figure>' +
		'<button type="button" class="lightbox-nav lightbox-next" aria-label="Next image">&rsaquo;</button>';
	document.body.appendChild(box);

	var bigImg = box.querySelector('.lightbox-img');
	var caption = box.querySelector('.lightbox-caption');
	var closeBtn = box.querySelector('.lightbox-close');
	var prevBtn = box.querySelector('.lightbox-prev');
	var nextBtn = box.querySelector('.lightbox-next');
	var current = 0;
	var opener = null;

	if (images.length < 2) {
		prevBtn.hidden = true;
		nextBtn.hidden = true;
	}

	function captionFor(img) {
		var fig = img.closest('figure');
		var cap = fig && fig.querySelector('figcaption');
		return cap ? cap.textContent.trim() : img.alt;
	}

	function show(i) {
		current = (i + images.length) % images.length;
		var img = images[current];
		bigImg.src = img.currentSrc || img.src;
		bigImg.alt = img.alt;
		caption.textContent = captionFor(img);
		// images that link elsewhere (e.g. an accessible Google Doc) keep that link
		var link = img.closest('a[href]');
		if (link) {
			var a = document.createElement('a');
			a.href = link.href;
			a.target = '_blank';
			a.rel = 'noopener';
			a.textContent = 'Open the accessible version';
			caption.appendChild(document.createTextNode(' '));
			caption.appendChild(a);
		}
	}

	function open(i) {
		opener = document.activeElement;
		show(i);
		box.hidden = false;
		document.body.classList.add('lightbox-open');
		closeBtn.focus();
	}

	function close() {
		box.hidden = true;
		document.body.classList.remove('lightbox-open');
		bigImg.removeAttribute('src');
		if (opener && opener.focus) opener.focus();
	}

	images.forEach(function (img, i) {
		img.classList.add('lightbox-trigger');
		img.setAttribute('tabindex', '0');
		img.setAttribute('role', 'button');
		img.setAttribute('aria-label', 'View full screen: ' + img.alt);
		img.addEventListener('click', function (e) {
			e.preventDefault(); // don't follow a wrapping link
			open(i);
		});
		img.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				open(i);
			}
		});
	});

	closeBtn.addEventListener('click', close);
	prevBtn.addEventListener('click', function () { show(current - 1); });
	nextBtn.addEventListener('click', function () { show(current + 1); });
	box.addEventListener('click', function (e) {
		if (e.target === box || e.target.classList.contains('lightbox-figure')) close();
	});

	document.addEventListener('keydown', function (e) {
		if (box.hidden) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'ArrowLeft' && images.length > 1) show(current - 1);
		else if (e.key === 'ArrowRight' && images.length > 1) show(current + 1);
		else if (e.key === 'Tab') {
			// keep focus inside the viewer
			var focusables = Array.prototype.filter.call(
				box.querySelectorAll('button, a[href]'),
				function (el) { return !el.hidden; }
			);
			var first = focusables[0], last = focusables[focusables.length - 1];
			if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
			else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
		}
	});
})();
