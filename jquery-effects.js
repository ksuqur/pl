/**
 * Дополнительное задание к лабораторной работе № 10
 * «Используйте элементы jQuery для своей страницы»
 *
 * Здесь jQuery используется на портфолио Ксении:
 * - плавная прокрутка по якорям меню
 * - подсветка и анимация карточек проектов / skills
 * - эффекты для формы обратной связи
 * - кнопка «Наверх»
 * - лёгкая анимация фото в блоке «Кто я?»
 */
(function ($) {
  "use strict";

  $(function () {
    // ---------- 1. Плавная прокрутка по якорям меню ----------
    $('a[href^="#"]').on("click", function (e) {
      const target = $(this.getAttribute("href"));
      if (target.length) {
        e.preventDefault();
        $("html, body").animate(
          { scrollTop: target.offset().top - 70 },
          600
        );
      }
    });

    // ---------- 2. Подсветка карточек проектов при наведении ----------
    $(".project").on("mouseenter", function () {
      $(this).stop(true).animate({ opacity: 1 }, 150).addClass("jq-hover");
      $(this).siblings(".project").stop(true).animate({ opacity: 0.72 }, 150);
    });

    $(".project").on("mouseleave", function () {
      $(".project").stop(true).animate({ opacity: 1 }, 200).removeClass("jq-hover");
    });

    // ---------- 3. Клик по skill — короткий «пульс» ----------
    $(".skill").on("click", function () {
      const $card = $(this);
      $card
        .animate({ marginTop: "-6px" }, 120)
        .animate({ marginTop: "0px" }, 120);
      $card.toggleClass("jq-skill-active");
    });

    // ---------- 4. Форма обратной связи: фокус и проверка имени ----------
    const $form = $("#contactForm");
    const $name = $form.find('input[name="name"]');
    const $message = $form.find('textarea[name="message"]');
    const $rating = $form.find('select[name="rating"]');
    const $status = $("#status");

    // Подсветка поля при фокусе
    $form.find("input, textarea, select").on("focus", function () {
      $(this).addClass("jq-field-focus");
    }).on("blur", function () {
      $(this).removeClass("jq-field-focus");

      // Если имя пустое при blur — красная рамка (как в задании 2 лабы)
      if ($(this).is($name) && !$.trim($(this).val())) {
        $(this).addClass("jq-field-error");
      } else {
        $(this).removeClass("jq-field-error");
      }
    });

    // При вводе убираем ошибку
    $name.on("input", function () {
      if ($.trim($(this).val())) {
        $(this).removeClass("jq-field-error");
      }
    });

    // Лёгкая анимация статуса после отправки (дополняет script.js)
    const statusNode = document.getElementById("status");
    if (statusNode && "MutationObserver" in window) {
      const observer = new MutationObserver(function () {
        if ($.trim($status.text())) {
          $status.hide().fadeIn(350);
        }
      });
      observer.observe(statusNode, { childList: true, characterData: true, subtree: true });
    }

    // ---------- 5. Фото в «Кто я?»: увеличение по клику ----------
    $(".about-photo-frame").on("click", function () {
      $(this).toggleClass("jq-photo-zoom");
      $(".about-photo-hint").text(
        $(this).hasClass("jq-photo-zoom") ? "Кликни, чтобы уменьшить" : "Это я ✷"
      );
    });

    // ---------- 6. Кнопка «Наверх» ----------
    const $toTop = $('<button type="button" id="jqToTop" aria-label="Наверх">↑</button>');
    $("body").append($toTop);

    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 400) {
        $toTop.fadeIn(200);
      } else {
        $toTop.fadeOut(200);
      }
    });

    $toTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 500);
    });

    // ---------- 7. Появление секций (доп. к IntersectionObserver) ----------
    // Небольшая задержка для .reveal, чтобы jQuery тоже участвовал в анимации
    $(".reveal").each(function (index) {
      const $el = $(this);
      // если уже visible — просто лёгкий акцент
      if ($el.hasClass("visible")) {
        $el.css({ opacity: 0 }).delay(index * 40).animate({ opacity: 1 }, 400);
      }
    });

    console.log("jQuery effects loaded (lab 10 extra task)");
  });
})(jQuery);
