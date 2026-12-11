const cvSearch = document.getElementById("cv-search");
const clearCvSearch = document.getElementById("cv-search-clear");
const searchStatus = document.getElementById("cv-search-status");
const cvCards = Array.from(document.querySelectorAll(".card"));

// code for the search function

if (cvSearch && clearCvSearch && searchStatus) {
  const updateSearch = () => {
    const query = cvSearch.value.trim().toLocaleLowerCase();
    const matches = [];

    cvCards.forEach((card) => {
      const isMatch = query !== "" && card.textContent.toLocaleLowerCase().includes(query);
      card.classList.toggle("card-search-match", isMatch);
      if (isMatch) matches.push(card);
    });

    if (!query) {
      searchStatus.textContent = "Type a keyword to highlight matching sections.";
    } else if (matches.length === 0) {
      searchStatus.textContent = "No sections match that keyword.";
    } else {
      searchStatus.textContent = `${matches.length} matching section${matches.length === 1 ? "" : "s"} highlighted.`;
    }

    return matches;
  };

  cvSearch.addEventListener("input", updateSearch);
  cvSearch.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    const firstMatch = updateSearch()[0];
    if (firstMatch) {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      firstMatch.scrollIntoView({ behavior, block: "center" });
    }
  });

  clearCvSearch.addEventListener("click", () => {
    cvSearch.value = "";
    updateSearch();
    cvSearch.focus();
  });
}

// code for the emaul copying 

const emailLink = document.getElementById("contact-email");
const copyEmailButton = document.getElementById("copy-email");
const copyEmailStatus = document.getElementById("copy-email-status");

if (emailLink && copyEmailButton && copyEmailStatus) {
  copyEmailButton.addEventListener("click", async () => {
    if (!navigator.clipboard || !window.isSecureContext) {
      copyEmailStatus.textContent = "Clipboard access is unavailable here. Select and copy the email address.";
      return;
    }

    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
      copyEmailStatus.textContent = "Email address copied.";
    } catch (error) {
      console.error("Could not copy the email address.", error);
      copyEmailStatus.textContent = "Could not copy. Select and copy the email address instead.";
    }
  });
}
