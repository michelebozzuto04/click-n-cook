import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DefaultLayout({ search, setSearch }) {
  return (   
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Header  search={search} setSearch={setSearch}  />

      <Outlet />
      <Footer />
    </div>
  );
}
