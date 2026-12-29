import { Outlet } from 'react-router';
// import { Header } from '@/components/Header';
// import { Footer } from '@/components/Footer';

export const DefaultLayout = () => {
  return (
    <div className="p-4">
      {/* <Header /> */}
      <main className="container mx-auto">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </div>
  );
};
