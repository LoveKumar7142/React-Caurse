import { Outlet, useNavigation } from "react-router-dom"
import Header from './Header'
import Footer from './Footer'
import Loading from "./Loading";

const AppLayout = () => {
    const navigation = useNavigation();
    // console.log(navigation);
    const isLoading = navigation.state === "loading";
    // if(navigation.state === "loading") return <Loading />;
  return (
    <div>
      <Header />
      {isLoading && <Loading />} {/* Loading UI inside the layout */}
      <Outlet />
      <Footer />
    </div>
  )
}

export default AppLayout
