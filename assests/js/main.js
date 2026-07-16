 const menuBtn = document.querySelector(".menu-toggle");
        const nav = document.querySelector(".nav-container");

        const langSwitcher = document.querySelector(".lang-switcher");

        menuBtn.addEventListener("click", () => {

            nav.classList.toggle("active");

            if (nav.classList.contains("active")) {
                nav.appendChild(langSwitcher);
                nav.appendChild(bookBtn);
            } else {
                document.querySelector(".header-inner").appendChild(bookBtn);
                document.querySelector(".header-inner").appendChild(langSwitcher);
            }

        });