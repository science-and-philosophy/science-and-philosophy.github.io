# Science and Philosophy Open Library

A dependency-free static catalog for GitHub Pages. No installation or build step is required.

## Deploy

Create a GitHub repository, place these files in its root, and select the default branch and root folder under Settings → Pages → Deploy from a branch. The site works at either an organization site or a project subpath.

## Add a title

Edit `catalog.js`. Add only books and assets that the author(s) have approved for public distribution. Each entry has a unique URL-safe `id`, title, subtitle, authors, subject, summary, description, edition, citation, license, and optional `cover` and `resources`. Omit unknown metadata rather than inventing it.

Example object (illustrative only):
```js
{
  id: "example-book",
  title: "Example Book",
  authors: "Author Name",
  subject: "Philosophy of Physics",
  summary: "A concise introduction.",
  description: "A longer book description.",
  edition: "First edition",
  citation: "Author Name. Example Book. First edition.",
  cover: "covers/example.jpg",
  license: "CC BY 4.0",
  resources: {
    "Read PDF": "https://example.org/verified-release/book.pdf",
    "LaTeX source": "https://example.org/verified-release/source.zip"
  }
}
```

Use actual verified resource URLs, not the illustrative values above. Separate book repositories and versioned releases are recommended; archival DOIs can be added after deposit. Do not put unpublished manuscripts or private data into the public site repository. No blanket book license is implied by this site.
