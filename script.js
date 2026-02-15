const container = document.getElementById('container');
const icon = document.querySelector('i');
 container.addEventListener("dblclick",function(){
    icon.style.transform = 'translate(-50%,-50%) scale(1)'
    setTimeout(function(){
        icon.style.transform = 'translate(-50%,-50%) scale(0)'
    },2000)
 })
