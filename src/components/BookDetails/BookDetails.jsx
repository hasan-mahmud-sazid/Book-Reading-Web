import React from "react";
import { useLoaderData, useParams } from "react-router-dom";

const BookDetails = () => {
  const { bookId } = useParams();
  const id = parseInt(bookId);
  const data = useLoaderData();
  const book = data.find((book) => book.bookId === id);

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12 flex flex-col md:flex-row gap-12 items-start bg-white">
      <figure className="w-full md:w-1/2 bg-gray-100 rounded-2xl p-16 flex justify-center items-center min-h-143.25">
        <img
          src={image}
          alt={bookName}
          className="shadow-2xl rounded-sm w-full max-w-87.5 object-contain"
        />
      </figure>

      <div className="w-full md:w-1/2 flex flex-col">
        <h1 className="text-4xl font-bold text-gray-900 font-serif">
          {bookName}
        </h1>
        <p className="text-xl font-medium text-gray-700 mt-3 border-b border-[#13131326] pb-4">
          {author}
        </p>

        <p className="text-xl font-medium text-gray-700 py-3 border-b border-[#13131326]">
          {category}
        </p>

        <div className="mt-6 leading-relaxed">
          <p className="text-gray-800">
            <span className="font-bold">Review:</span>
            {review}
          </p>
        </div>

        <div className="flex items-center gap-4 mt-8 pb-6 border-b border-[#13131326]">
          <span className="font-bold text-gray-900">Tag</span>
          <div className="flex gap-3">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-green-500 bg-green-50 px-4 py-1 rounded-full text-sm font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex">
            <span className="w-40 text-gray-500 mr-16.25">Number of Pages</span>
            {totalPages}
          </div>
          <div className="flex">
            <span className="w-40 text-gray-500 mr-16.25">Publisher:</span>
            {publisher}
          </div>
          <div className="flex">
            <span className="w-40 text-gray-500 mr-16.25">
              Year of Publishing:
            </span>
            {yearOfPublishing}
          </div>
          <div className="flex">
            <span className="w-40 text-gray-500 mr-16.25">Rating:</span>
            <p>{rating}</p>
          </div>
        </div>
        <div className="flex gap-4 mt-8">
          <button className="px-8 py-3 border border-gray-300 rounded-lg font-bold hover:bg-gray-100 transition">
            Read
          </button>
          <button className="px-8 py-3 bg-[#50B1C9] text-white rounded-lg font-bold hover:bg-[#3d8da1] transition">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
