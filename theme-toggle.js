const themeToggle = document.getElementById('themeToggle');
const rootElement = document.documentElement;

const setTheme = (theme) => {
    if (theme === 'light') {
        rootElement.classList.add('light-mode');
        themeToggle.textContent = '☀️';
        themeToggle.setAttribute('aria-pressed', 'true');
        localStorage.setItem('theme', 'light');
    } else {
        rootElement.classList.remove('light-mode');
        themeToggle.textContent = '🌙';
        themeToggle.setAttribute('aria-pressed', 'false');
        localStorage.setItem('theme', 'dark');
    }
};

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    setTheme('light');
} else {
    setTheme('dark');
}

themeToggle.addEventListener('click', () => {
    const isLight = rootElement.classList.toggle('light-mode');
    setTheme(isLight ? 'light' : 'dark');
});
