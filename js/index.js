const profileLinks = document.querySelectorAll('.profiles a');

profileLinks.forEach((link) => {
    link.addEventListener('click', () => {
        const profile = link.closest('.profile');
        const name = profile?.querySelector('span')?.textContent?.trim() ?? '';
        const image = profile?.querySelector('img')?.getAttribute('src') ?? '';

        if (name) {
            localStorage.setItem('perfilAtivoNome', name);
        }

        if (image) {
            localStorage.setItem('perfilAtivoImagem', image);
        }
    });
});
