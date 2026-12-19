function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

// Service card for the home page (static data from data.js)
function renderServiceCard(service, base = "") {
  return `
    <div class="col-md-6 col-lg-4">
      <div class="service-card p-4 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-accent px-3 py-2 rounded-pill">${service.categoryName}</span>
            <span class="fw-bold text-accent">${service.price}</span>
          </div>
          <h5 class="fw-bold mt-2">${service.title}</h5>
          <p class="text-secondary small mb-3">${service.shortDesc}</p>
        </div>
        <div>
          <div class="d-flex justify-content-between align-items-center small text-secondary border-top pt-3 mb-3">
            <span><img src="images/${service.photo}" class="avatar-sm" alt=""> ${service.providerName}</span>
            <span>⭐ ${service.rating}</span>
          </div>
          <a href="${base}service-details.html?id=${service.id}" class="btn btn-primary w-100">View Details</a>
        </div>
      </div>
    </div>
  `;
}

function initHomePage() {
  const container = document.getElementById("featuredServices");
  if (!container || typeof SERVICES === "undefined") return;
  container.innerHTML = SERVICES.slice(0, 3).map((s) => renderServiceCard(s, "html/")).join("");
}

// Form that validates required fields, then saves the data (Firestore or localStorage)
function attachValidatedForm(options) {
  const form = document.getElementById(options.formId);
  const alertBox = document.getElementById(options.alertId);
  if (!form || !alertBox) return;

  if (options.prefillService) {
    const serviceInput = document.getElementById("serviceNameInput");
    const paramTitle = getQueryParam("service");
    if (serviceInput && paramTitle) {
      serviceInput.value = paramTitle;
    }
  }

  function showAlert(type, message) {
    alertBox.className = "alert alert-" + type;
    alertBox.textContent = message;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    form.classList.add("was-validated");

    if (!form.checkValidity()) {
      alertBox.classList.add("d-none");
      return;
    }

    const submitBtn = form.querySelector("button[type=submit]");
    if (submitBtn) submitBtn.disabled = true;

    const data = {};
    form.querySelectorAll("input[id], select[id], textarea[id]").forEach(function (el) {
      data[el.id] = el.value.trim();
    });

    try {
      await DB.add(options.collection, options.transform ? options.transform(data) : data);
      showAlert("success", options.successMessage);
      form.reset();
      form.classList.remove("was-validated");
    } catch (err) {
      console.error(err);
      showAlert("danger", "Something went wrong while saving. Please try again.");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function buildServiceFromForm(data) {
  const category = CATEGORIES.find((c) => c.id === data.serviceCategory);
  return {
    title: data.serviceTitle,
    categoryId: data.serviceCategory,
    categoryName: category ? category.name : data.serviceCategory,
    providerName: data.providerName,
    providerMajor: data.providerMajor,
    price: data.servicePrice,
    rating: "New",
    duration: "To be agreed",
    contact: data.providerContact,
    shortDesc: data.serviceDesc.length > 100 ? data.serviceDesc.slice(0, 100) + "..." : data.serviceDesc,
    fullDesc: data.serviceDesc
  };
}

document.addEventListener("DOMContentLoaded", function () {
  initHomePage();

  attachValidatedForm({
    formId: "requestForm",
    alertId: "requestSuccess",
    successMessage: "Your service request was sent successfully! The provider will contact you soon.",
    collection: "requests",
    prefillService: true
  });
  attachValidatedForm({
    formId: "addServiceForm",
    alertId: "addServiceSuccess",
    successMessage: "Your service was published successfully! You can now find it on the Services page.",
    collection: "services",
    transform: buildServiceFromForm
  });
  attachValidatedForm({
    formId: "contactForm",
    alertId: "contactSuccess",
    successMessage: "Your message was received successfully! We will reply to you soon.",
    collection: "messages"
  });
});
