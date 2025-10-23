const Logo = () => (
  <a href="/">
    <div className="flex items-center">
      {/* Play button */}
      <div className="w-9 h-6 bg-red-600 rounded-md flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3 h-3 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M4 2v20l16-10L4 2z" />
        </svg>
      </div>

      {/* Brand Text */}
      <span className="text-2xl font-bold text-black mx-0.5">
        YoHub<sup className="font-light text-sm pb-5">IN</sup>
      </span>
    </div>
  </a>
);

export default Logo;
