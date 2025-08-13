'use strict';
const modal = document.querySelector('.modal');
const closemodal= document.querySelector('.close-modal');
const showmodal= document.querySelectorAll('.show-modal');
const overlay= document.querySelector('.overlay hidden');
console.log(overlay);

const openModal= function(){
    console.log('button clicked');
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');

};

for(let i=0; i<showmodal.length; i++)
showmodal[i].addEventListener('click', openModal);
const closeModal= function(){

modal.classList.add('hidden');
modal.classList.add('hidden');
    };
closemodal.addEventListener('click', closeModal);

  
  

    document.addEventListener('keydown', function (e) {
console.log(e.key);
if(e.key === 'Escape'){
if(!modal.classList.contains('hidden'))
    closeModal();
}})
    ;