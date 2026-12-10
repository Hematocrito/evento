import { useCallback, useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Speakers from '@/components/Speakers';
import Agenda from '@/components/Agenda';
import Rsvp from '@/components/Rsvp';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';

export default function App() {
  const [attendeeCount, setAttendeeCount] = useState<number | null>(null);

  const refreshCount = useCallback(async () => {
    if (!supabase) return;

    const { data, error } = await supabase.rpc('rsvp_count');
    if (!error && typeof data === 'number') {
      setAttendeeCount(data);
    }
  }, []);

  useEffect(() => {
    refreshCount();
  }, [refreshCount]);

  return (
    <div className="min-h-screen bg-navy-950">
      <Header />
      <main>
        <Hero attendeeCount={attendeeCount} />
        <About />
        {/* <Speakers /> */}
        {/* <Agenda /> */}
        {/* <Rsvp onRsvp={refreshCount} /> */}
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
