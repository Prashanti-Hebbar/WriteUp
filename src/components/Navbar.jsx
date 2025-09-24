import logo from '../assets/notes.png';

export const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full flex items-center bg-white shadow-md px-4 py-2 z-50">
      <div className="w-12 h-12">
        <img className="w-full h-full" src={logo} alt="logo" />
      </div>
      <h3 className="text-emerald-900 text-4xl ml-3 font-bold">NoteIt</h3>
    </header>
  )
}
