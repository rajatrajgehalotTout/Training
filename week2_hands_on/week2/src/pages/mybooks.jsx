import { books } from "../lib/booksDB.js";

export default function MyBooks() {
  console.log(books);
  if (books.length === 0) {
    return (
      <div className="md:w-1/2 mx-auto bg-gray-600 h-auto py-5 flex flex-col items-center justify-center">
        <h2 className="text-white text-2xl font-bold mb-6">My Books</h2>
        <p className="text-white text-lg">
          You have no books in your collection.
        </p>
      </div>
    );
  }
  return (
    <div className="md:w-1/2 mx-auto bg-gray-600 h-auto py-5 flex flex-col items-center justify-center">
      <h2 className="text-white text-2xl font-bold mb-6">My Books</h2>
      <div className="flex flex-col items-center">
        {books.map((book) => (
          <div
            className="flex flex-col md:flex-row justify-center items-center w-full md:w-2/3 gap-8 p-4"
            key={book.key}
          >
            <img
              src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-M.jpg`}
              alt={book?.title}
              width={200}
              height={300}
              className="rounded-lg shadow-xl"
              onError={(e) => {
                e.target.src =
                  "https://ia801705.us.archive.org/view_archive.php?archive=/29/items/l_covers_0008/l_covers_0008_15.zip&file=0008153054-M.jpg";
              }}
            />
            <div className="text-white">
              <h3 className="text-xl font-bold mb-2">{book?.title}</h3>
              <p className="text-amber-100 mb-1">
                <strong>Published:</strong> {book?.publish_date}
              </p>
              <p className="text-amber-100 mb-3">
                <strong>Publisher:</strong> {book?.publishers[0]}
              </p>
              <p className="text-white">
                {book?.description ||
                  "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et sapiente, velit officia nobis earum illum quia dolorum voluptates. Asperiores, inventore!"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
