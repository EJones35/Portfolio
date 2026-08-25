// Dropdown behaviour for the nav - works without JS too (native <details>),
// this just adds outside-click close, Escape close, and close-on-navigate.

document.querySelectorAll("details.nav-dropdown").forEach((dropdown) => {
	const summary = dropdown.querySelector("summary");
	if (!summary) return;

	function closeDropdown(refocus = false) {
		if (!dropdown.hasAttribute("open")) return;
		dropdown.removeAttribute("open");
		if (refocus) summary.focus();
	}

	dropdown.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => closeDropdown());
	});

	document.addEventListener("click", (e) => {
		if (!dropdown.contains(e.target)) {
			closeDropdown();
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") {
			closeDropdown(true);
		}
	});
});
