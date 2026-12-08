import TopBar from "./TopBar";
import MainHeader from "./MainHeader";
import Navigation from "./Navigation";

const Header = () => {
  return (
    <header>
      <TopBar />
      <MainHeader />
      <Navigation />
    </header>
  );
};

export default Header;