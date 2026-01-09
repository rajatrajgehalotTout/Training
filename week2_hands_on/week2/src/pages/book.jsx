/* import { use, useEffect } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../axios";

export default function Book() {
  const { id } = useParams();
  useEffect(() => {
    async function fetchBook() {
      const response = await axiosInstance.get(`/books/${id}.json`);
      console.log(response.data);
    }
    fetchBook();
  }, [id]);
  return <div>holo</div>;
}
 */

import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axiosInstance from "../axios.js";
import { UseLoaderContext } from "../hooks/loaderHook.js";
import { books } from "../lib/booksDB.js";

function BookDetailPage() {
  const { id } = useParams(); // Get book ID from URL
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  //const {loading, State(true);
  const { setLoading } = UseLoaderContext();

  function addToLibrary(book) {
    // Add book to library logic
    books.push(book);
  }

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        // Use functional update to avoid stale state
        setLoading(true);
        const response = await axiosInstance.get(`/books/${id}.json`);
        setBook(response.data);
        setLoading(false);

        // Use functional update
      } catch (err) {
        console.error("Error fetching book:", err);
        setLoading(false);
      }
    };

    fetchBookDetails();
  }, [id]);

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Book Not Found</h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center text-blue-600 hover:text-blue-800"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Books
        </button>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Book Cover Section */}
            <div className="md:w-1/3 p-8 bg-gray-100">
              <div className="sticky top-8">
                <div className="aspect-[3/4] bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg flex items-center justify-center">
                  <img
                    src={`https://covers.openlibrary.org/b/olid/${id}-M.jpg`}
                    alt={book.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Additional Info Card */}
                <div className="mt-8 bg-white rounded-lg p-6 shadow">
                  <h3 className="font-bold text-lg mb-4">Quick Facts</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Format</p>
                      <p className="font-semibold">
                        {book.physical_format || "Paperback"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Published</p>
                      <p className="font-semibold">
                        {book.publish_date || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Pages</p>
                      <p className="font-semibold">Not specified</p>
                    </div>
                    {book.isbn_13 && (
                      <div>
                        <p className="text-sm text-gray-500">ISBN-13</p>
                        <p className="font-semibold">{book.isbn_13[0]}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Book Details Section */}
            <div className="md:w-2/3 p-8 md:p-12">
              {/* Title & Author */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                    {book.physical_format || "Book"}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                  {book.title}
                </h1>
                <div className="flex items-center text-gray-600 mb-6">
                  <span className="mr-2">by</span>
                  {book.authors ? (
                    <p className="text-xl font-medium">
                      {book.authors.join(", ")}
                    </p>
                  ) : (
                    <p className="text-xl font-medium">Unknown Author</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center"
                  onClick={() => addToLibrary(book)}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                  Add to Library
                </button>
                <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 font-medium">
                  Preview Book
                </button>
                <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 font-medium flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  Add to Wishlist
                </button>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">
                      Publication Details
                    </h3>
                    <div className="space-y-3">
                      {book.publishers && (
                        <div>
                          <span className="text-gray-600">Publisher: </span>
                          <span className="font-medium">
                            {book.publishers.join(", ")}
                          </span>
                        </div>
                      )}
                      {book.publish_places && (
                        <div>
                          <span className="text-gray-600">Location: </span>
                          <span className="font-medium">
                            {book.publish_places.join(", ")}
                          </span>
                        </div>
                      )}
                      {book.publish_date && (
                        <div>
                          <span className="text-gray-600">Year: </span>
                          <span className="font-medium">
                            {book.publish_date}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">
                      Identifiers
                    </h3>
                    <div className="space-y-3">
                      {book.lccn && book.lccn[0] && (
                        <div>
                          <span className="text-gray-600">LCCN: </span>
                          <span className="font-medium">{book.lccn[0]}</span>
                        </div>
                      )}
                      {book.oclc_numbers && (
                        <div>
                          <span className="text-gray-600">OCLC: </span>
                          <span className="font-medium">
                            {book.oclc_numbers.join(", ")}
                          </span>
                        </div>
                      )}
                      {book.ocaid && (
                        <div>
                          <span className="text-gray-600">
                            Open Library ID:{" "}
                          </span>
                          <a
                            href={`https://openlibrary.org${book.key}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                            {book.ocaid}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">
                      Classification
                    </h3>
                    {book.lc_classifications &&
                    book.lc_classifications.length > 0 ? (
                      <div className="space-y-2">
                        {book.lc_classifications.map(
                          (classification, index) => (
                            <div key={index} className="bg-gray-50 p-3 rounded">
                              <span className="font-mono text-sm">
                                {classification}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    ) : (
                      <p className="text-gray-500">
                        No classification available
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">
                      Revision History
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-gray-600">Created: </span>
                        <span className="font-medium">
                          {formatDate(book.created?.value)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Last Modified: </span>
                        <span className="font-medium">
                          {formatDate(book.last_modified?.value)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Revisions: </span>
                        <span className="font-medium">
                          {book.revision || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Source Records */}
              {book.source_records && book.source_records.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">
                    Source Records
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {book.source_records.map((source, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {source.split(":")[0]}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Works */}
              {book.works && book.works.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">
                    Related Works
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600">
                      This edition is part of{" "}
                      <span className="font-medium">{book.works.length}</span>{" "}
                      work(s).
                      <a
                        href={`https://openlibrary.org${book.works[0].key}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        View work details →
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Data provided by Open Library API • Last updated{" "}
            {formatDate(book.last_modified?.value)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookDetailPage;
