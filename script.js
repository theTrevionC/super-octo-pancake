$(function () {
  const savedTheme = localStorage.getItem("tidebound-theme");
  if (savedTheme === "dark") {
    $("body").addClass("dark");
    $(".theme-toggle").text("Light mode");
  }

  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("dark");
    const isDark = $("body").hasClass("dark");
    $(this).text(isDark ? "Light mode" : "Dark mode");
    localStorage.setItem("tidebound-theme", isDark ? "dark" : "light");
  });

  $(".nav-toggle").on("click", function () {
    const open = $(".nav").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open).text(open ? "×" : "☰");
  });

  $(".quiz-options button").on("click", function () {
    const correct = $(this).data("answer") === "correct";
    $(".quiz-options button").removeClass("correct-answer wrong-answer").prop("disabled", true);
    $(this).addClass(correct ? "correct-answer" : "wrong-answer");
    $("#quiz-result").text(correct ? "Correct. Local tide information is essential." : "Not quite. Check the local tide table.");
  });

  $("#reset-quiz").on("click", function () {
    $(".quiz-options button").removeClass("correct-answer wrong-answer").prop("disabled", false);
    $("#quiz-result").text("");
  });

  $(".thumb").on("click", function () {
    const index = $(".thumb").index(this) + 1;
    $(".thumb").removeClass("active");
    $(this).addClass("active");
    $("#gallery-image").fadeOut(120, function () {
      $(this).attr("src", $(".thumb.active").data("image")).attr("alt", $(".thumb.active").data("name")).fadeIn(180);
    });
    $("#gallery-name").text($(this).data("name"));
    $("#gallery-count").text(String(index).padStart(2, "0") + " / 04");
  });

  function filterDestinations() {
    const query = $("#destination-search").val().toLowerCase().trim();
    const category = $(".filter.active").data("filter");
    let visible = 0;
    $(".destination").each(function () {
      const matchesQuery = $(this).data("search").includes(query);
      const matchesCategory = category === "all" || $(this).data("category").includes(category);
      const show = matchesQuery && matchesCategory;
      $(this).toggle(show);
      if (show) visible++;
    });
    $("#empty-state").toggle(visible === 0);
  }

  $("#destination-search").on("input", filterDestinations);
  $(".filter").on("click", function () {
    $(".filter").removeClass("active");
    $(this).addClass("active");
    filterDestinations();
  });

  $("#calculate").on("click", function () {
    const hours = Math.max(1, Math.min(12, Number($("#hours").val()) || 1));
    const pace = Number($("#pace").val());
    const miles = hours * pace;
    $("#distance-result").text("Estimated range: " + miles + " miles round trip");
  });

  $(".faq button").on("click", function () {
    const article = $(this).closest(".faq");
    const open = article.hasClass("open");
    $(".faq").removeClass("open").find(".faq-answer").slideUp(180);
    $(".faq button").attr("aria-expanded", "false").find(".faq-icon").text("+");
    if (!open) {
      article.addClass("open").find(".faq-answer").slideDown(180);
      $(this).attr("aria-expanded", "true").find(".faq-icon").text("−");
    }
  });
});
