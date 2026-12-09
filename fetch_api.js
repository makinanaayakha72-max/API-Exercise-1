// TODO: Store the API's base URL in a constant
const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Fetch the data and return one collection (books, authors, members, loans)
async function fetchCollection(name) {
  const response = await fetch(API_BASE_URL);

  // Check response.ok and throw an error if the request fails
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data[name];
}

// Fetch a single book by its id and log its title and year
async function getBookById(id) {
  const books = await fetchCollection("books");
  const book = books.find((b) => b.id === id);

  if (!book) {
    throw new Error(`Book ${id} was not found (404)`);
  }

  console.log(`"${book.title}" was published in ${book.year}.`);
  return book;
}

// TODO: Wrap your requests in try...catch and log a friendly error message
async function safeGetBook(id) {
  try {
    return await getBookById(id);
  } catch (error) {
    console.error(`Sorry, we couldn't load book ${id}. Please try again later.`);
    console.error(error.message); // technical detail for developers
  }
}
// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    const [authors, members] = await Promise.all([
      fetchCollection("authors"),
      fetchCollection("members"),
    ]);

    console.log("Authors:", authors);
    console.log("Members:", members);
  } catch (error) {
    console.error("Sorry, we couldn't load the authors and members.");
    console.error(error.message);
  }
}

safeGetBook(4);
safeGetBook(999);
getAuthorsAndMembers();