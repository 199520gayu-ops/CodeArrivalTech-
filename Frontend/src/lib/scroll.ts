/** Hash route for the booking page: yoursite.com/#/book */
export const BOOK_HASH = "#/book";

const onRoutePage = () => window.location.hash.startsWith("#/");

/** Leave a route page (e.g. the booking page) and show the home page. */
export function goHome() {
  if (onRoutePage()) {
    history.pushState(null, "", window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/** "contact" opens the booking page; any other id scrolls to that section of the home page. */
export function go(id: string) {
  if (id === "contact") {
    window.location.hash = BOOK_HASH.slice(1);
    return;
  }
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  if (onRoutePage()) {
    goHome();
    setTimeout(scroll, 120);
  } else scroll();
}