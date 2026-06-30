function app() {
  return {
    dark: false,
    mm: false,
    sc: false,
    s: 'hero',

    init() {
      // dark mode
      this.dark = localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      this.$watch('dark', v => localStorage.setItem('theme', v ? 'dark' : 'light'));

      // scroll
      window.addEventListener('scroll', () => {
        this.sc = window.scrollY > 20;
        this.updateSection();
      }, { passive: true });

      // reveal
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));

      // year
      document.getElementById('yr').textContent = new Date().getFullYear();
    },

    updateSection() {
      const atBottom = (window.innerHeight + window.scrollY) >= document.body.scrollHeight - 60;
      if (atBottom) { this.s = 'contact'; return; }
      const ids = ['contact','blog','reviews','about','work','services','hero'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) { this.s = id; return; }
      }
    }
  }
  
}
function getInputValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
}

function sendmail() {
    const name = getInputValue("fname");
    const email = getInputValue("femail");
    const phone = getInputValue("fphone");
    const message = getInputValue("fmessage");
    const subject = getInputValue("fsubject");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!name) {
        alert("Please enter your name.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (phone && !phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const params = {
      name: name,
        fname: name,
        femail: email,
        fmessage: message,
        title: subject,
    };

    const serviceID = "service_cm3n1sr";
    const templateID = "template_r95hvw9";

    emailjs.send(serviceID, templateID, params)
        .then(() => {
            document.getElementById("fname").value = "";
            document.getElementById("femail").value = "";
            document.getElementById("fmessage").value = "";
            document.getElementById("fsubject").value = "";
            const phoneField = document.getElementById("fphone");
            if (phoneField) {
                phoneField.value = "";
            }
            alert("Your message was sent successfully!");
        })
        .catch((err) => {
            console.error(err);
            alert("Failed to send message.");
        });
}