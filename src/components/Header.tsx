export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-20 bg-black/40 backdrop-blur-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-red-600">Netflix</h1>

      <nav className="text-white flex gap-6">
        <a href="/">Home</a>
      </nav>
    </header>
  );
}
