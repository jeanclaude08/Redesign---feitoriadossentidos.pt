$(document).ready(function () {
  $(`[unique-script-id="w-w-dm-id"] .btn-box`).click(function () {
    $(this).parent().children(".overlay").show();
  });

  $(`[unique-script-id="w-w-dm-id"] .overlay`).click(function (event) {
    if (event.target === this) {
      $(this).hide();
    }
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      $(`[unique-script-id="w-w-dm-id"] .overlay`).hide();
    }
  });
});
