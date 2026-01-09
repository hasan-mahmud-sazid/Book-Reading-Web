import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";

const Book = ({ book }) => {
  const { bookId, image, bookName, author, rating, category, tags } = book;

  return (
    <Link to={`/books/${bookId}`}>
      <div className="bg-base-100 p-6 border border-gray-100 w-93.5 min-h-120.5 rounded-2xl mb-6">
        <figure className="bg-[rgba(243,243,243,1)] rounded-2xl flex justify-center items-center w-81.5 h-57.5">
          <img
            src={image}
            alt={bookName}
            className="w-[124.81px] h-41.5 object-contain shadow-lg mx-5"
          />
        </figure>

        <div className="card-body px-0">
          <div className="flex gap-3 text-green-500 font-medium">
            {tags.map((tag) => (
              <span className="bg-green-50 px-3 py-1 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>

          <h2 className="card-title text-2xl font-bold mt-4">{bookName}</h2>
          <p className="font-medium text-gray-600">By: {author}</p>

          <div className="border-t border-dashed my-4"></div>

          <div className="card-actions justify-between items-center">
            <div className="text-gray-600 font-medium">
              {category || "Fiction"}
            </div>
            <div className="flex items-center gap-2 font-medium">
              {rating || "5.00"}
              <CiStar className="text-xl" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
