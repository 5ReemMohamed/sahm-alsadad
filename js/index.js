
const siteHeader = document.getElementById("siteHeader");

window.addEventListener("scroll", function () {
    if (window.scrollY > 40) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }
});

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const city = document.getElementById("contactCity").value;
        const service = document.getElementById("contactService").value;
        const message = document.getElementById("contactMessage").value.trim();

        const phonePattern = /^05[0-9]{8}$/;

        if (!phonePattern.test(phone)) {
            alert("يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05");
            return;
        }

        if (!name || !city || !service || !message) {
            alert("يرجى استكمال جميع البيانات");
            return;
        }

        const whatsappMessage = `
مرحباً سهم السداد،

أرغب في التواصل والاستفسار عن خدماتكم.

الاسم: ${name}
رقم الجوال: ${phone}
المدينة: ${city}
نوع الاستفسار: ${service}

تفاصيل الاستفسار:
${message}

شكراً لكم.
        `;

        const whatsappURL =
            "https://wa.me/966544435566?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank", "noopener");

        contactForm.reset();

    });

document.getElementById("footerYear").textContent =
    new Date().getFullYear();

});
