type HeaderProps = {
  text: string;
};

function Header({ text }: HeaderProps) {
  return <h1 className="text-amber-700 text-7xl">{text}</h1>;
}

export default Header;
