const Header = ({ navItems }) => {
  return (
    <header className="header">
      <h1>BloomFI</h1>
      <nav>
        <ul>
          {navItems.map((nav) => {
            return (
              <li>
                <a href="" className="nav">
                  {nav}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <button>Launch Beta</button>
    </header>
  );
};

export default Header;
