import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        {children}
      </div>
    </>
  );
}

export default Layout;