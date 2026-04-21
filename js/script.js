document.addEventListener('DOMContentLoaded',function(){
const animateOnScrollElemens = document.querySelectorAll ('.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right')

const observer = new IntersectionObserver ( (entries) => {

    entries.forEach(Entry => {
        if(Entry.isIntersecting){
            Entry.target.classList.add('animated');
    } else{ 
        Entry.target.classList.remove('animated');
    }

    });
     },{
        threshold:0.1,
        rootMargin:'0px 0px-50px 0px'
});

animateOnScrollElemens.forEach(Element =>{ 
    observer.observe(Element);
})

});
