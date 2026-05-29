import CalexiaLogo from './calexia-logo';

const Header = () => {
  return (
    <header className="w-full bg-transparent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-2">
        <div className="flex justify-center">
          <CalexiaLogo />
        </div>
      </div>
    </header>
  );
};

export default Header;
