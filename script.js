const button = document.getElementById('AnimateButton');
button.addEventListener('click', () => {
    window.open('https://www.youtube.com/@OfficialAntE', '_blank)');
});

const button1 = document.getElementById('codeButton');
button1.addEventListener('click', () => {
    window.open('https://playvortex.io/users/14162/profile', '_blank');
});

const clickSound = new Audio('dragon-studio-pop-402324.mp3');

document.querySelectorAll('button, button1, button2, button3').forEach((clickable) => {
    clickable.addEventListener('click', () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});