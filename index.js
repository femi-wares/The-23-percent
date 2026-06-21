window.addEventListener('DOMContentLoaded', () => {
    "use strict"
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('action');
             } 
        });
    }, {
        threshold: 0.20,
        rootMargin: '0px 0px -100px 0px'
    });
    revealElements.forEach(el => observer.observe(el));

    // menu functionality
    const hamburger_menu = document.getElementById('hamburger_menu');
    const desktop_nav = document.getElementById('desktop_nav');

    function initiateMenu() {
        hamburger_menu.addEventListener('click', () => {
            desktop_nav.classList.toggle('visible');
        });
    }
    initiateMenu();

    const navlinks = document.querySelector('.navlink');
    navlinks.addEventListener('click', () => {
        console.log(navlinks);
        desktop_nav.remove();
    });

    // initiate homepage oversight
    const oversight = document.getElementById('oversight');
    oversight.addEventListener('click', () => {
        const oversightDiv = document.createElement('div');
        oversightDiv.className = 'oversightdiv';
        oversightDiv.style.cssText = `
         display:block;
         position:fixed;
         height:100vh;
         top:0;
         width:100%;
         z-index:999;
        `;
        document.body.appendChild(oversightDiv);
        if (oversightDiv) {
            const oversightDivSub = document.createElement('div');
            oversightDivSub.className = 'oversightdivsub';
            // append subdiv to main created div
            oversightDiv.appendChild(oversightDivSub);
            oversightDivSub.innerHTML = `
          <div style="text-align:center;">
            <h3>To see investment oversight , you need to create an account!</h3>
          </div>
          `;
            setTimeout(() => {
                oversightDiv.remove();
            }, 3000);
        };
    })
    function signupRedirect() {
        document.getElementById('createbtn').addEventListener('click', () => {
            window.location.href = "login.html";
            // here you would just casually redirect to the signup page for neccessary operation.
        })
    }
    signupRedirect();
});