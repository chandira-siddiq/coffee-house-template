    // Select all FAQ toggle icons
    const icons = document.querySelectorAll('[id^="faq-cnt-cntr-sub-i"]');

    icons.forEach((icon, index) => {
      icon.addEventListener("click", () => {
        const para = document.getElementById(`faq-cnt-cntr-sub-p${index + 1}`);

        if (para) {
          // Toggle display
          if (para.style.display === "block") {
            para.style.display = "none";
          } else {
            para.style.display = "block";
          }
        }
      });
    });