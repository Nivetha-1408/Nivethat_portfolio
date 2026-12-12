const d=document.getElementById('big');
document.querySelectorAll('.cert').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');d.firstElementChild.src=i.src;d.firstElementChild.alt=i.alt;d.showModal()});
d.onclick=()=>d.close();
