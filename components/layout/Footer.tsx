const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 text-center py-4 mt-auto">
      <p className="text-gray-600">© {new Date().getFullYear()} ALX Project</p>
    </footer>
  );
};

export default Footer;
