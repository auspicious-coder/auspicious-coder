import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LegalPage = ({ title, lastUpdated, content }) => {
  return (
    <div className="min-h-screen bg-[#030014] text-slate-300 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
        <p className="text-sm text-slate-500 mb-10">Last Updated: {lastUpdated}</p>
        
        <div className="prose prose-invert prose-slate max-w-none prose-headings:text-white prose-a:text-primary-400">
          {content}
        </div>
      </div>
    </div>
  );
};

export default LegalPage;