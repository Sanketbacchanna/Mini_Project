import { useState, useEffect } from "react";
import DOMPurify from "dompurify";
import "./App.css";

function App() {
  const [pages, setPages] = useState([]);
  const [activePage, setActivePage] = useState("Home");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      import.meta.env.DEV
        ? "http://localhost:5000/api/pages"
        : `${import.meta.env.BASE_URL}pages.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load content");
        }
        return res.json();
      })
      .then((data) => setPages(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const currentPage = pages.find(
    (page) => page.title === activePage
  );

  return (
    <>
      <header>
        <h1>MCA Department Portal</h1>
        <p>Learn, Innovate and Build Your Future</p>
      </header>

      <nav>
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => setActivePage(page.title)}
          >
            {page.title}
          </button>
        ))}
      </nav>

      <main>
        {loading && <p>Loading content...</p>}

        {error && <p>{error}</p>}

        {currentPage && (
          <>
            <h1>{currentPage.title}</h1>

            <div
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  currentPage.body || ""
                ),
              }}
            />
          </>
        )}

        {!loading && !error && !currentPage && (
          <p>No page found.</p>
        )}
      </main>

      <footer>
        <p>© 2026 MCA Department Portal</p>
        <p>Powered by Drupal, React and Node.js</p>
      </footer>
    </>
  );
}

export default App;