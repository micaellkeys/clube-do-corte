const dialog=document.querySelector('.photo-dialog');
const largePhoto=dialog.querySelector('img');
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
 largePhoto.src=button.dataset.photo;
 largePhoto.alt=button.querySelector('img').alt;
 dialog.showModal();
}));
dialog.querySelector('.close-photo').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
