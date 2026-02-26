$(document).ready(function () {

$("#burger").on("click", function () {
  $("#menu").addClass("open");
});

$("#menu")
  .find("*")
  .on("click", function () {
    $("#menu").removeClass("open");
  });


  $("#order-form").on("submit", function (e) {
    e.preventDefault();

    $(".error-text").remove();
    $("input").removeClass("error-input");

    let hasError = false;

    let product = $("#product");
    let name = $("#name");
    let phone = $("#phone");
    let form = $("#order-form");

    function showError(input, message) {
      input.addClass("error-input");
      input.after('<div class="error-text">' + message + "</div>");
      hasError = true;
    }

    if (product.val().trim() === "") {
      showError(product, "Необходимо ввести товар");
    }

    if (name.val().trim() === "") {
      showError(name, "Необходимо ввести имя");
    }

    if (phone.val().trim() === "") {
      showError(phone, "Необходимо ввести телефон");
    } 

    if (!hasError) {
      $("#loader").addClass("active");

      $.ajax({
        url: "https://testologia.ru/checkout",
        type: "POST",
        data: {
          product: product.val(),
          name: name.val(),
          phone: phone.val(),
        },
        success: function (response) {
          $("#loader").removeClass("active");

          if (response.success === 1) {
            form.hide();

            form.parent().append(
                '<div class="success-message">' +
                  "Спасибо за Ваш заказ. Мы скоро свяжемся с Вами!" +
                  "</div>",
              );
          } else {
            alert(
              "Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ",
            );
          }
        },
        error: function () {
          $("#loader").hide();
          alert(
            "Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ",
          );
        },
      });
    }
  });

  $("#phone").mask("+375 (99) 999-99-99");


$(".products-slider").on("click", ".product__image a", function (e) {
    e.preventDefault();
  });

  $(".products-slider").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 3,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  });

  new WOW({
    boxClass: "wow",
    animateClass: "animate__animated",
    offset: 100,
    mobile: true,
    live: true,
  }).init();

  
//   function scrollToSection(selector) {
//   const element = document.querySelector(selector);
//   if (element) {
//     element.scrollIntoView({ behavior: "smooth" });
//   }
// }

// $(".hvr-grow, .menu-macaroons").click(function () {
//   scrollToSection(".products");
// });

// $(".menu-title").click(function () {
//   scrollToSection(".information");
// });

// $(".menu-form").click(function () {
//   scrollToSection(".orders");
// });

$('.products-slider').magnificPopup({
  delegate: "a",
  type: "image",
})


// $(".products-slider .product__image a").on("click", function (e) {
//   e.preventDefault();

//   let imgSrc = $(this).attr("href");
//   $("#image-popup .popup-img").attr("src", imgSrc);

//   $("#image-popup").addClass("open");
// });

// $(".popup-close").on("click", function () {
//   $("#image-popup").removeClass("open");
// });

// $("#image-popup").on("click", function (e) {
//   if ($(e.target).is("#image-popup")) {
//     $("#image-popup").removeClass("open");
//   }
// });




  $('.btn__number').click(function () {

        let productName = $(this)
            .closest('.product__description')
            .find('.product__text-main')
            .text();

        $('#product').val(productName);

        $('.orders')[0].scrollIntoView({behavior: "smooth"});
      });


});