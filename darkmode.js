document.addEventListener('DOMContentLoaded',() =>{
    const btnMode = document.getElementById('btnTroca');
    const corpo = document.body;
    btnMode.addEventListener('click', () => {
    corpo.classList.toggle('dark-mode');

    if(corpo.classList.contains('dark-mode')){
        btnMode.innerText = "☀"
    }else{
        btnMode.innerText = "🌙"

    }
    })
});