const NEXT_PUBLIC_NEXT_URL = process.env.NEXT_PUBLIC_NEXT_URL

function PageFooter () {
  return (
    <footer className="bg-gradient-to-r from-[#7E4BB8] from-30% to-[#4B7CDC] to-75% text-gray-100 lg:h-32 py-6 flex items-center justify-center">
      <div className="grid lg:grid-cols-2 w-9/12 mx-auto">
        <div className="lg:text-left text-center text-lg lg:mb-0 mb-2">
          <a href={`${NEXT_PUBLIC_NEXT_URL}/impressum`}>Impressum</a> |{" "}
          <a href="https://www.htl-villach.at/" target="_blank">
            HTL Website <i className="bi bi-box-arrow-up-right" />
          </a>
        </div>
        <div className="lg:text-right text-center">
          <a href="#" className="ms-6 hover:text-gray-300 transition-all">
            <i className="bi bi-facebook" />
          </a>
          <a href="#" className="ms-6 hover:text-gray-300 transition-all">
            <i className="bi bi-instagram" />
          </a>
          <a href="#" className="ms-6 hover:text-gray-300 transition-all">
            <i className="bi bi-linkedin" />
          </a>
          <a href="#" className="ms-6 hover:text-gray-300 transition-all">
            <i className="bi bi-play-btn-fill" />
          </a>
          <a href="#" className="ms-6 hover:text-gray-300 transition-all">
            <i className="bi bi-tiktok" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default PageFooter;
