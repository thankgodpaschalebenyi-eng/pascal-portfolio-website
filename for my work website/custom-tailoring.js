const whatsappNumber = "2348012345678";
const tailorEmail = "veyra@example.com";

const form = document.getElementById("customForm");

const whatsappBtn = document.getElementById("whatsappBtn");
const emailBtn = document.getElementById("emailBtn");


function getFormMessage() {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const outfit = document.getElementById("outfit").value;
    const color = document.getElementById("color").value;
    const quantity = document.getElementById("quantity").value;
    const measurements = document.getElementById("measurements").value;
    const description = document.getElementById("message").value;


    return `Hello Veyra Couture,

I would like to request a custom outfit.

Name: ${name}
Phone / WhatsApp: ${phone}
Email: ${email}
Outfit Type: ${outfit}
Preferred Colour: ${color}
Quantity: ${quantity}

Measurements:
${measurements || "Not provided"}

Description:
${description}

Thank you.`;
}


// WhatsApp Button
whatsappBtn.addEventListener("click", function () {

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const message = getFormMessage();

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});


// Email Button
emailBtn.addEventListener("click", function () {

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const message = getFormMessage();

    const subject = encodeURIComponent("Custom Outfit Request");

    const body = encodeURIComponent(message);

    window.location.href =
        `mailto:${tailorEmail}?subject=${subject}&body=${body}`;
});