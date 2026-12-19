const dialog = document.getElementById("deleteDialog");

function displayModal() {
  const btns = document.querySelectorAll("[data-delete-url]");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      dialog.querySelector("form").action = btn.dataset.deleteUrl;
      dialog.showModal();
      let dialogHeading = dialog.querySelector("#deleteDialogTitle");
      dialogHeading.textContent = btn.dataset.deleteTitle;
    });
  });
}
function closeModal() {
  dialog?.querySelector("[data-dialog-close]").addEventListener("click", () => {
    dialog.close();
  });
}

displayModal();
closeModal();
