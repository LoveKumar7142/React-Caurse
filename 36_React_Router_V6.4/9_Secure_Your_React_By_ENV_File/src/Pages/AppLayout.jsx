import Header from './Header'
import { Outlet, useNavigation } from 'react-router-dom'
import Footer from './Footer'
import { LoadingPage } from './LoadingPage';

const AppLayout = () => {
  const navigation = useNavigation();
  if (navigation.state === "loading") return <LoadingPage />
  else {
    return (
      <div>
        <Header />
        <Outlet />
        <Footer />
      </div>
    )
  }
}

export default AppLayout
