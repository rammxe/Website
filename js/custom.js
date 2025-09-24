$(function () {
  // 변수 선언
  let con01, con02, con03, con04, headerHeight;
  let isScrollingProgrammatically = false;

  // 섹션 위치 업데이트 함수 (헤더 높이 빼서 저장)
  function updateOffsets() {
    headerHeight = $("header").outerHeight();
    con01 = $("#con01").offset().top - headerHeight;
    con02 = $("#con02").offset().top - headerHeight;
    con03 = $("#con03").offset().top - headerHeight;
    con04 = $("#con04").offset().top - headerHeight;
  }

  // 윈도우 리사이즈 시 위치 재계산
  $(window).on("resize", updateOffsets);
  updateOffsets();

  // 스크롤 이벤트
  $(window).on("scroll", function () {
    if (isScrollingProgrammatically) return; // 애니메이션 중엔 무시

    let scroll = $(this).scrollTop();

    // 헤더 고정 토글
    if (scroll >= con02) {
      $("header").addClass("on");
      $(".wrap").addClass("scrolled");
    } else {
      $("header").removeClass("on");
      $(".wrap").removeClass("scrolled");
    }

    // 내비게이션 및 섹션 on 클래스 처리
    $("#con02, #con03").removeClass("on");

    if (scroll >= con01 && scroll < con02) {
      $("#navi li").removeClass("on").eq(0).addClass("on");
    } else if (scroll >= con02 && scroll < con03) {
      $("#navi li").removeClass("on").eq(1).addClass("on");
      $("#con02").addClass("on");
    } else if (scroll >= con03 && scroll < con04) {
      $("#navi li").removeClass("on").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else if (scroll >= con04) {
      $("#navi li").removeClass("on").eq(3).addClass("on");
    }
  });
  // 우측 co 버튼 클릭 시 마지막 섹션 이동
  $(".wrap .right .co").on("click", function () {
    let lastIndex = $("section").length - 1;
    $("#navi li").removeClass("on").eq(lastIndex).addClass("on");
    scrollToSection(lastIndex);
  });

  // 섹션으로 부드럽게 이동하는 함수
  function scrollToSection(index) {
    let headerHeight = $("header").outerHeight();
    let target = $("section").eq(index).offset().top - headerHeight;
    console.log("스크롤 목표 위치:", target);
    $("html, body").animate({ scrollTop: target }, 600);
  }

  // 좌측 메뉴 클릭 시 섹션 이동
  $(".wrap .left li").on("click", function () {
    let i = $(this).index();

    isScrollingProgrammatically = true; // 프로그래밍 스크롤 시작

    $("#navi li").removeClass("on").eq(i).addClass("on");

    scrollToSection(i, function () {
      // 애니메이션 끝나면 플래그 해제
      isScrollingProgrammatically = false;
    });
  });

  $("#navi li").on("click", function () {
    let i = $(this).index();

    isScrollingProgrammatically = true;

    $("#navi li").removeClass("on").eq(i).addClass("on");

    scrollToSection(i, function () {
      isScrollingProgrammatically = false;
    });
    // 클릭한 섹션에 따라 #con02.on 붙이기/떼기
    if (i === 1) {
      // con02 섹션이 두 번째(인덱스 1)일 때
      $("#con02").addClass("on");
    } else {
      $("#con02").removeClass("on");
    }
  });

  // 가구 메뉴 클릭 시 이미지와 설명 변경
  $(".furniture-menu p").on("click", function () {
    let i = $(this).index();

    $(".furniture-menu p").removeClass("on");
    $(this).addClass("on"); // 클릭한 메뉴만 on

    $(".furniture-visuals .furniture-panel").removeClass("active");
    $(".furniture-visuals .furniture-panel").eq(i).addClass("active");

    $(".bottom .furniture-panel").removeClass("active");
    $(".bottom .furniture-panel").eq(i).addClass("active");
  });

  // Swiper 초기화
  var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 3,
    coverflowEffect: {
      rotate: 20,
      stretch: 0,
      depth: 50,
      modifier: 1,
      slideShadows: true,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      renderBullet: function (index, className) {
        return (
          '<span class="' +
          className +
          '" style="background-color: #b4985cff;"></span>'
        );
      },
    },
    navigation: {
      nextEl: ".next",
      prevEl: ".prev",
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });
  // 자동 배경 이미지 슬라이드
  let i = 0;
  let $panel = $("#con01 .panel li");
  let total = $panel.length;

  function fade() {
    $panel.fadeOut(500);
    $panel.eq(i).fadeIn(500);
  }

  function start() {
    setInterval(function () {
      i = (i + 1) % total;
      fade();
    }, 4000); // 4초 간격
  }

  start(); // 자동 슬라이드 시작
});
