import CalexiaLogo from './calexia-logo';

const Footer = () => {
  return (
    <footer className="w-full bg-transparent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-4">
          <CalexiaLogo />
          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} CalexIA. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
