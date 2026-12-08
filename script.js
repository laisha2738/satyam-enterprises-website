
/* =========================================================
   SATYAM ENTERPRISES
   Complete website interactions
   ========================================================= */


/* 01. BUSINESS CONTACT DETAILS */

const WHATSAPP_NUMBER = "918796029976";
const EMAIL_ADDRESS = "satyam3927@gmail.com";

const cleanWhatsAppNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

const whatsappConfigured =
  cleanWhatsAppNumber.length >= 10 &&
  !WHATSAPP_NUMBER.includes("X");

const getWhatsAppLink = (message) => {
  return `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(message)}`;
};

const openWhatsApp = (message, statusElement = null) => {
  if (!whatsappConfigured) {
    if (statusElement) {
      statusElement.textContent =
        "WhatsApp contact is not configured. Please use the email option instead.";
    }
    return false;
  }

  window.open(
    getWhatsAppLink(message),
    "_blank",
    "noopener,noreferrer"
  );

  return true;
};


/* 02. MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  mainNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      mainNav.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    });

  });

}


/* 03. ENQUIRY FORM ELEMENTS */

const enquiryForm = document.getElementById("enquiryForm");

const customerName = document.getElementById("customerName");

const customerType = document.getElementById("customerType");

const customerDetails = document.getElementById("customerDetails");

const formStatus = document.getElementById("formStatus");

const sendEmailButton = document.getElementById("sendEmail");


/* 04. SELECTED PRODUCTS */

const selectedProducts = new Set();

const productChipList = document.getElementById("productChipList");

const selectedProductsLabel = document.getElementById("selectedProducts");

const clearProductsButton = document.getElementById("clearProducts");

const stickyEnquiryBar = document.getElementById("stickyEnquiryBar");

const stickyEnquiryCount = document.getElementById("stickyEnquiryCount");

const stickyEnquiryButton = document.getElementById("stickyEnquiryButton");


/* 05. HELPER: ADD INFORMATION TO THE ENQUIRY FORM */

const addDetailsLine = (line) => {

  if (!customerDetails || !line) return;

  const current = customerDetails.value.trim();

  const existingLines = current
    .split("\n")
    .map((item) => item.trim());

  if (!existingLines.includes(line)) {

    customerDetails.value = current
      ? `${current}\n${line}`
      : line;

  }

};


/* 06. HELPER: SCROLL TO CONTACT FORM */

const scrollToContact = (focusDetails = false) => {

  const contactSection = document.getElementById("contact");

  if (contactSection) {

    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

  if (focusDetails && customerDetails) {

    window.setTimeout(() => {
      customerDetails.focus();
    }, 500);

  }

};


/* 07. CREATE THE ENQUIRY MESSAGE */

const makeEnquiryMessage = () => {

  const name = customerName?.value.trim() || "Not provided";

  const type = customerType?.value || "General enquiry";

  const details = customerDetails?.value.trim() || "Not specified";

  const products = Array.from(selectedProducts);

  const productLine = products.length
    ? `Selected products: ${products.join(", ")}`
    : "";

  return [
    "Hello Satyam Enterprises,",
    "",
    "I would like to make an enquiry.",
    "",
    `Name: ${name}`,
    `Enquiry type: ${type}`,
    productLine,
    `Details: ${details}`,
    "",
    "Thank you."
  ]
    .filter(Boolean)
    .join("\n");

};


/* 08. UPDATE THE SELECTED PRODUCTS DISPLAY */

const updateStickyBar = () => {

  const count = selectedProducts.size;

  if (stickyEnquiryBar) {

    stickyEnquiryBar.hidden = count === 0;

  }

  if (stickyEnquiryCount) {

    stickyEnquiryCount.textContent =
      `${count} ${count === 1 ? "item" : "items"} selected`;

  }

};


const refreshSelectedProducts = () => {

  const items = Array.from(selectedProducts);

  if (selectedProductsLabel) {

    selectedProductsLabel.textContent = items.length
      ? `Selected: ${items.join(" · ")}`
      : "No items selected yet.";

  }

  if (customerType && items.length && !customerType.value) {

    customerType.value = "Other product enquiry";

  }

  updateStickyBar();

};


/* 09. PRODUCT CHIP SELECTION */

if (productChipList) {

  const productChips = productChipList.querySelectorAll("[data-product]");

  productChips.forEach((chip) => {

    chip.setAttribute("aria-pressed", "false");

    chip.addEventListener("click", () => {

      const product = chip.dataset.product;

      if (!product) return;

      if (selectedProducts.has(product)) {

        selectedProducts.delete(product);

        chip.setAttribute("aria-pressed", "false");

      } else {

        selectedProducts.add(product);

        chip.setAttribute("aria-pressed", "true");

      }

      refreshSelectedProducts();

    });

  });

}


/* 10. CLEAR ALL SELECTED PRODUCTS */

if (clearProductsButton) {

  clearProductsButton.addEventListener("click", () => {

    selectedProducts.clear();

    productChipList?.querySelectorAll("[data-product]").forEach((chip) => {

      chip.setAttribute("aria-pressed", "false");

    });

    refreshSelectedProducts();

  });

}


/* 11. STICKY ENQUIRY BUTTON */

if (stickyEnquiryButton) {

  stickyEnquiryButton.addEventListener("click", () => {

    if (customerType && !customerType.value) {

      customerType.value = "Other product enquiry";

    }

    scrollToContact(true);

  });

}


/* 12. PRODUCT SEARCH WITH ALTERNATE KEYWORDS */

const stockSearch = document.getElementById("stockSearch");

const stockEmpty = document.getElementById("stockEmpty");


const normaliseSearchText = (value) => {

  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

};


if (stockSearch && productChipList) {

  const productChips = Array.from(
    productChipList.querySelectorAll("[data-product]")
  );

  stockSearch.addEventListener("input", () => {

    const query = normaliseSearchText(stockSearch.value);

    let visibleCount = 0;

    productChips.forEach((chip) => {

      const productName = normaliseSearchText(chip.dataset.product);

      const keywords = normaliseSearchText(chip.dataset.keywords);

      const searchableText = `${productName} ${keywords}`;

      const matches = !query || searchableText.includes(query);

      chip.hidden = !matches;

      if (matches) {
        visibleCount++;
      }

    });

    if (stockEmpty) {

      stockEmpty.hidden = !query || visibleCount > 0;

    }

  });

}


/* 13. NOT LISTED PRODUCT BUTTON */

const askNotListed = document.getElementById("askNotListed");

if (askNotListed) {

  askNotListed.addEventListener("click", () => {

    if (customerType) {
      customerType.value = "Other product enquiry";
    }

    addDetailsLine(
      "I am looking for an item not listed above. I can share its name or a photo."
    );

    scrollToContact(true);

  });

}


/* 14. CATEGORY BUTTONS */

document.querySelectorAll("[data-category]").forEach((item) => {

  item.addEventListener("click", () => {

    const category = item.dataset.category;

    if (customerType && category) {

      customerType.value = category;

    }

  });

});


/* 15. ENQUIRY LINKS */

document.querySelectorAll("[data-enquiry]").forEach((item) => {

  item.addEventListener("click", () => {

    const enquiry = item.dataset.enquiry;

    if (!enquiry) return;

    if (customerType) {

      const matchingOption = Array.from(customerType.options || [])
        .find((option) =>
          option.value === enquiry ||
          option.text.trim() === enquiry
        );

      if (matchingOption) {

        customerType.value = matchingOption.value;

      } else if (enquiry.toLowerCase().includes("aeromax")) {

        customerType.value = "Aeromax products";

      } else if (enquiry.toLowerCase().includes("custom")) {

        customerType.value = "Customised stationery";

      } else {

        customerType.value = "Other product enquiry";

      }

    }

    addDetailsLine(`Enquiry: ${enquiry}`);

  });

});


/* 16. BRAND ENQUIRY BUTTONS */

document.querySelectorAll("[data-brand]").forEach((brandButton) => {

  brandButton.addEventListener("click", () => {

    const brandName = brandButton.dataset.brand;

    if (!brandName) return;

    if (customerType) {

      customerType.value = "Brand or product availability";

    }

    addDetailsLine(
      `Brand: ${brandName}. Please share product availability and details.`
    );

    scrollToContact(true);

  });

});


/* 17. ENQUIRY FORM SUBMISSION */

if (enquiryForm) {

  enquiryForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!enquiryForm.reportValidity()) {
      return;
    }

    const message = makeEnquiryMessage();

    const opened = openWhatsApp(message, formStatus);

    if (opened && formStatus) {

      formStatus.textContent =
        "Your enquiry is ready in WhatsApp. Please review it there before sending.";

    }

  });

}


/* 18. EMAIL FALLBACK */

if (sendEmailButton) {

  sendEmailButton.addEventListener("click", () => {

    if (!enquiryForm) return;

    if (!enquiryForm.reportValidity()) {
      return;
    }

    const subject = encodeURIComponent(
      "Enquiry for Satyam Enterprises"
    );

    const body = encodeURIComponent(
      makeEnquiryMessage()
    );

    window.location.href =
      `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

    if (formStatus) {

      formStatus.textContent =
        "Your email app should open with your enquiry ready to review.";

    }

  });

}


/* 19. PRICE LIST REQUEST */

const priceListRequest = document.getElementById("priceListRequest");

if (priceListRequest) {

  priceListRequest.addEventListener("click", (event) => {

    event.preventDefault();

    const message = [
      "Hello Satyam Enterprises,",
      "",
      "I would like to request your latest price list.",
      "Please share the available details.",
      "",
      "Thank you."
    ].join("\n");

    const opened = openWhatsApp(message, formStatus);

    if (!opened) {

      scrollToContact();

    }

  });

}


/* 20. DIRECT WHATSAPP LINKS */

const directWhatsApp = document.getElementById("directWhatsApp");

const floatingWhatsApp = document.getElementById("floatingWhatsApp");

const defaultWhatsAppMessage =
  "Hello Satyam Enterprises, I would like to make an enquiry.";


[directWhatsApp, floatingWhatsApp].forEach((link) => {

  if (!link) return;

  if (whatsappConfigured) {

    link.href = getWhatsAppLink(defaultWhatsAppMessage);

    link.target = "_blank";

    link.rel = "noopener noreferrer";

  } else {

    link.href = "#contact";

  }

  link.addEventListener("click", (event) => {

    if (!whatsappConfigured) {

      event.preventDefault();

      if (formStatus) {

        formStatus.textContent =
          "WhatsApp contact is not configured. Please use the email option.";

      }

      scrollToContact();

      return;

    }

    event.preventDefault();

    openWhatsApp(defaultWhatsAppMessage, formStatus);

  });

});


/* 21. CURRENT YEAR IN FOOTER */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}


/* 22. INITIALISE THE PAGE */

refreshSelectedProducts();

