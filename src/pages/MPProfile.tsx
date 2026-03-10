import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MPProfileCard from '@/components/MPProfileCard';
import { useAuth } from '@/context/AuthContext';
import { fetchMPProfile } from '@/services/api';
import type { MP } from '@/data/ugandaData';

export default function MPProfile() {
  const { id } = useParams<{ id: string }>();
  const { token } = useAuth();
  const [mp, setMp] = useState<MP | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token && id) {
      setLoading(true);
      fetchMPProfile(Number(id), token)
        .then(data => {
          const p = data.profile;
          setMp({
            id: p.id.toString(),
            name: p.full_name,
            constituency: p.constituency || '',
            district: p.district || '',
            region: (p.region || 'Central') as any,
            party: (p.political_party || 'Independent') as any,
            gender: 'Male',
            type: 'Directly Elected',
            term: p.term_of_office || '',
            verified: !!p.verified,
            bio: p.biography || '',
          });
        })
        .catch(err => setError('Unable to load profile'))
        .finally(() => setLoading(false));
    }
  }, [token, id]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-8 px-4 sm:px-6 max-w-4xl mx-auto">
        {loading && <p>Loading...</p>}
        {!token && <p>Please sign in to view this profile.</p>}
        {error && <p className="text-red-500">{error}</p>}
        {mp && <MPProfileCard mp={mp} compact={false} />}
      </div>
      <Footer />
    </div>
  );
}
