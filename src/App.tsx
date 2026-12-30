import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Advantages from '@/components/Advantages';
import BookingForm from '@/components/BookingForm';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-graphite-900 text-gray-100">
      <Header />
      <main>
        <Hero />
        <Services />
        <Advantages />
        <BookingForm />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
