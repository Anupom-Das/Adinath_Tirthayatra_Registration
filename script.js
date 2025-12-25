// ---------------------------
// 🔹 Payment method toggle
// ---------------------------
const mainForm = document.getElementById("myForm");
const paymentSelect = document.getElementById("payment-method");
const cashProviderField = document.getElementById("cash-provider-field");
const transactionField = document.getElementById("transaction-field");
const cashProviderSelect = cashProviderField.querySelector("select");
const transactionInput = transactionField.querySelector("input");

paymentSelect.addEventListener("change", function () {
  const method = this.value;

  if (method === "Cash") {
    cashProviderField.style.display = "block";
    transactionField.style.display = "none";
    cashProviderSelect.setAttribute("required", "true");
    transactionInput.removeAttribute("required");
    transactionInput.value = "";
  } else if (method === "Bkash" || method === "Nagad") {
    transactionField.style.display = "block";
    cashProviderField.style.display = "none";
    transactionInput.setAttribute("required", "true");
    cashProviderSelect.removeAttribute("required");
    cashProviderSelect.value = "";
  } else {
    cashProviderField.style.display = "none";
    transactionField.style.display = "none";
    cashProviderSelect.removeAttribute("required");
    transactionInput.removeAttribute("required");
  }
});

// ---------------------------
// 🔹 Form submission logic
// ---------------------------
mainForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = mainForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.style.cursor = "not-allowed";
  submitBtn.innerText = "Submitting...";

  const data = new FormData(mainForm);

  try {
    // Send to Formspree
    const formspreeResponse = await fetch(mainForm.action, {
      method: mainForm.method,
      body: data,
      headers: { Accept: "application/json" }
    });

    // Send to Google Script
    const plainData = {
      name: data.get("name"),
      phone: data.get("phone"),
      message: data.get("message"),
      paymentMethod: data.get("payment_method"),
      transactionId: data.get("transaction_id"),
      cashProvider: data.get("cash_provider")
    };

    await fetch(
      "https://script.google.com/macros/s/AKfycbywjFHpU2s_BngEWI8pf6CIx9avGLtc_Fej_IU5PQjPXaKMuOGOs0oq1n1IvNMHM6H-BA/exec",
      {
        method: "POST",
        body: JSON.stringify(plainData)
      }
    );

    const formMessage = document.getElementById("form-message");

    if (formspreeResponse.ok) {
      formMessage.style.display = "block";
      formMessage.style.color = "green";
      formMessage.innerText =
        "✅ Form submitted successfully! Contact with Anupom Das / Abhishek / Soumya";

      submitBtn.style.display = "none";

      mainForm.reset();
      cashProviderField.style.display = "none";
      transactionField.style.display = "none";
    } else {
      formMessage.style.display = "block";
      formMessage.style.color = "red";
      formMessage.innerText = "❌ Something went wrong. Please try again.";

      submitBtn.disabled = false;
      submitBtn.style.cursor = "pointer";
      submitBtn.innerText = "Submit";
    }
  } catch (error) {
    console.log(error);
    const formMessage = document.getElementById("form-message");
    formMessage.style.display = "block";
    formMessage.style.color = "red";
    formMessage.innerText = "❌ Network error. Please try again.";

    submitBtn.disabled = false;
    submitBtn.style.cursor = "pointer";
    submitBtn.innerText = "Submit";
  }
});

// ---------------------------
// 🔹 Start Button → Show Form + Hide H2/H3
// ---------------------------
const startBtn = document.getElementById("start-btn");
const formSection = document.getElementById("myForm");
const bgMusic = document.getElementById("background-music");
const hideFormBtn = document.getElementById("hide-btn");

formSection.style.display = "none";
formSection.style.opacity = "0";
formSection.style.transition = "opacity 1s ease";

startBtn.addEventListener("click", () => {
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.catch(() =>
      console.log("Autoplay blocked until user clicks")
    );
  }

  formSection.style.display = "block";
  setTimeout(() => (formSection.style.opacity = "1"), 100);

  document.querySelector("h2").style.display = "none";
  document.querySelector("h3").style.display = "none";

  startBtn.style.display = "none";
  hideFormBtn.style.display = "inline-block";
});

// ---------------------------
// 🔹 Hide Form Button
// ---------------------------
hideFormBtn.addEventListener("click", () => {
  formSection.style.display = "none";

  document.querySelector("h2").style.display = "block";
  document.querySelector("h3").style.display = "block";

  hideFormBtn.style.display = "none";
  startBtn.style.display = "inline-block";
});

// ---------------------------
// 🔹 Show video section + hide / show button
// ---------------------------
const showVideosBtn = document.getElementById("show-videos-btn");
const hideVideosBtn = document.getElementById("hide-video-btn");
const videoSection = document.getElementById("video-section");

// Show videos
showVideosBtn.addEventListener("click", () => {
  videoSection.style.display = "block";
  videoSection.scrollIntoView({ behavior: "smooth" });
  showVideosBtn.style.display = "none";
  hideVideosBtn.style.display = "inline-block";
});

// Hide videos
hideVideosBtn.addEventListener("click", () => {
  videoSection.style.display = "none";
  hideVideosBtn.style.display = "none";
  showVideosBtn.style.display = "inline-block";
});



const buttons = document.querySelectorAll(".show-btn");
const boxes = document.querySelectorAll(".content-box");
const hideButtons = document.querySelectorAll(".hide-btn");

// SHOW button click
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");

    // Hide all boxes
    boxes.forEach(box => box.style.display = "none");

    // Show only target box
    document.getElementById(target).style.display = "block";
  });
});

// HIDE button click
hideButtons.forEach(hide => {
  hide.addEventListener("click", () => {
    hide.parentElement.style.display = "none";
  });
});
