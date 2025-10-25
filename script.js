let acc = document.getElementsByClassName('accordion');

for(let i = 0; i < acc.length; i++){
    acc[i].onclick = function(){
        acc[i].classList.toggle('active');
        let text =acc[i].querySelector('.text');
        if(text){
            text.classList.toggle('show');
        }
 }
}

