# CED-329: Lab # 09 – Exploring Rendering Methods in Next.js (SSR, SSG & CSR)

## Objective
To understand and implement **Server-Side Rendering (SSR)**, **Static Site Generation (SSG)**, and **Client-Side Rendering (CSR)** in Next.js, and compare their loading performance using Chrome DevTools.

---

## Implemented Routes
* **`/ssr` (Server-Side Rendering):** Uses `getServerSideProps()` to fetch a new joke from the API on the server on every request.
* **`/ssg` (Static Site Generation):** Uses `getStaticProps()` with `revalidate: 10` to pre-render the page at build time.
* **`/csr` (Client-Side Rendering):** Uses React `useState` and `useEffect` to fetch data inside the user's browser after the page loads.

---

## Performance Comparison (Chrome DevTools Network Tab Findings)

| Metric / Observation | SSR (`/ssr`) | SSG (`/ssg`) | CSR (`/csr`) |
| :--- | :--- | :--- | :--- |
| **Where Data is Fetched** | On the server at request time | On the server at build time | In the browser (client-side) |
| **Initial Load Speed** | Moderate (~300–450ms) — waits for server API call | Fastest (~15–40ms) — served directly as static HTML | Fast HTML shell (~30ms), but content takes ~350ms extra |
| **Network Tab Behavior** | Only document request appears; no client-side `fetch` request | Document loads instantly from cache; no client-side API call | Separate API request appears in **Fetch/XHR** tab while `"Loading..."` is shown |
| **SEO Support** | High (complete HTML sent by server) | Highest (pre-rendered static HTML) | Low (initial HTML only shows `"Loading..."`) |

---

## Summary of Performance Differences
* **SSG** delivers the fastest page load because HTML is pre-built once and reused without waiting for API responses on every visit.
* **SSR** ensures fresh data on every reload, which adds slight server latency before the page is sent to the browser.
* **CSR** renders an empty/loading shell first and fetches data via JavaScript in the browser, causing a visible delay before content appears.

---

## Best Use Cases
* **Server-Side Rendering (SSR):** Best for pages with frequently changing, real-time data that still require good SEO (e.g., news websites, live scores, e-commerce stock availability).
* **Static Site Generation (SSG):** Best for content that rarely changes and needs maximum speed and SEO (e.g., blogs, documentation, portfolios, landing pages).
* **Client-Side Rendering (CSR):** Best for private, interactive user dashboards where SEO is not needed (e.g., admin panels, user profile settings, analytics dashboards).
