import Logo from "../assets/logo.svg";

export default function Header() {
  return (
    <header className="bg-slate-800">
      <div className="mx-auto container px-5 py-16">
        <div className="flex justify-between items-center">
          <img className="w-32" src={Logo} alt="Logotipo" />
        </div>
        <nav></nav>
      </div>
    </header>
  );
}
