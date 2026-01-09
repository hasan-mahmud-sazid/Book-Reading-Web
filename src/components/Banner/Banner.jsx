import bannImg from "../../../src/assets/books.jpg";

const Banner = () => {
  return (
    <div className="hero bg-base-200 rounded-3xl min-h-138.5 max-w-360 mx-auto">
      <div className="hero-content flex-col lg:flex-row-reverse p-10 lg:p-24 justify-between">
        <img src={bannImg} className="max-w-sm rounded-lg" alt="Book Banner" />

        <div className="text-left">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight max-w-150">
            Books to freshen up your bookshelf
          </h1>

          <div className="mt-12">
            <button className="btn bg-green-500 hover:bg-green-600 text-white border-none px-7 text-lg font-bold">
              View The List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
