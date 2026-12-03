const pages = new Map([
  ["health", { title: "每日健康", label: "每日健康" }],
  ["safety", { title: "安全學習", label: "安全學習" }],
  ["garden", { title: "我的花園", label: "我的花園" }],
]);

const sections = [...document.querySelectorAll(".page")];
const pageLinks = [...document.querySelectorAll("[data-page-link]")];
const navigationStatus = document.querySelector("#navigation-status");

function showPage(shouldFocusHeading = false) {
  const requestedPage = window.location.hash.slice(1);
  const activePage = pages.has(requestedPage) ? requestedPage : "health";

  for (const section of sections) {
    section.hidden = section.id !== activePage;
  }

  for (const link of pageLinks) {
    if (link.dataset.pageLink === activePage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  const page = pages.get(activePage);
  document.title = `${page.title}｜HealthGrow 安心樂活`;
  navigationStatus.textContent = `已切換至${page.label}頁面`;

  if (shouldFocusHeading) {
    document.querySelector(`#${activePage}-title`).focus();
  }
}

const dateElement = document.querySelector("#today-date");
dateElement.textContent = new Intl.DateTimeFormat("zh-TW", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
}).format(new Date());

showPage();
window.addEventListener("hashchange", () => showPage(true));
