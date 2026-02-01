document.addEventListener('DOMContentLoaded', function() {
    
    
    const acc = document.getElementsByClassName("accordion");
    
    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            
            this.classList.toggle("active");

            
            var panel = this.nextElementSibling;

            
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                
                panel.style.maxHeight = panel.scrollHeight + "px";
            } 
        });
    }

    
    const modal = document.getElementById('welcomeModal');
    const closeBtn = document.querySelector('.close-btn');
    const enterBtn = document.getElementById('btn-enter');

    
    setTimeout(() => {
        modal.style.display = 'flex';
    }, 500);

    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }

    closeBtn.addEventListener('click', closeModal);
    enterBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target == modal) closeModal();
    });
});