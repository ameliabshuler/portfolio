// Remembers which portfolio version (design, research, product analyst) a visitor
// came through, so Home / My Work on shared pages lead back to that version.
(function () {
	var VERSIONS = ['design.html', 'research.html', 'product-analyst.html'];
	var KEY = 'portfolioHome';
	// GitHub Pages serves /research and /research.html alike, so add .html if it's missing.
	var page = location.pathname.split('/').pop();
	if (page && page.indexOf('.') === -1) page += '.html';

	try {
		// On a version page: remember it.
		if (VERSIONS.indexOf(page) !== -1) {
			localStorage.setItem(KEY, page);
			return;
		}
		// On a shared page: point the design.html links at the remembered version.
		var home = localStorage.getItem(KEY);
		if (!home || home === 'design.html' || VERSIONS.indexOf(home) === -1) return;
		var links = document.querySelectorAll('a[href="design.html"], a[href^="design.html#"]');
		for (var i = 0; i < links.length; i++) {
			links[i].setAttribute('href', links[i].getAttribute('href').replace('design.html', home));
		}
	} catch (e) {
		// Storage blocked (e.g. strict privacy mode): links keep pointing to design.html.
	}
})();
