const Footer = ({ bg }) => (
  <footer className={`text-center py-5 ${bg}`}>
    <div className="max-w-6xl mx-auto px-4 flex items-center justify-center">
      <p className="text-sm text-slate-500">
        &copy; {new Date().getFullYear()}{" "}
        <span className="text-brand font-bold">
          Online Recruitment Management System
        </span>
        . All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
