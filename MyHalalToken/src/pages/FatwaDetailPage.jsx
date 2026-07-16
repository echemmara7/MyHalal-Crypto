import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ThumbsUp, Share2, Bookmark } from 'lucide-react';

const FatwaDetailPage = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  
  // Mock data based on slug
  const fatwaData = {
    'bitcoin-investment': {
      title: 'Bitcoin as an Investment',
      author: 'Mufti Abdullah',
      date: 'May 15, 2025',
      content: `
        <h2>Question</h2>
        <p>Is Bitcoin permissible as an investment from an Islamic perspective?</p>
        
        <h2>Answer</h2>
        <p>Bitcoin and other cryptocurrencies can be permissible as investments under certain conditions:</p>
        
        <ol>
          <li><strong>Intention:</strong> The investment should be made with the intention of value preservation or growth, not for speculation or gambling purposes.</li>
          <li><strong>Understanding:</strong> The investor should have a reasonable understanding of the asset they are investing in.</li>
          <li><strong>Risk Management:</strong> The investment should be part of a diversified portfolio with appropriate risk management.</li>
          <li><strong>Avoidance of Excessive Gharar:</strong> While some uncertainty is inherent in all investments, excessive uncertainty (gharar) should be avoided.</li>
        </ol>
        
        <p>Bitcoin itself does not have any inherent haram characteristics. It is a digital asset that can be used as a store of value or medium of exchange. The permissibility depends on how it is used and traded.</p>
        
        <h2>Considerations</h2>
        <p>Muslims should be cautious about:</p>
        <ul>
          <li>Investing money they cannot afford to lose</li>
          <li>Day trading or speculative behavior that resembles gambling</li>
          <li>Using leverage or interest-based loans to purchase cryptocurrencies</li>
          <li>Investing in tokens that may be used primarily for haram activities</li>
        </ul>
        
        <p>In conclusion, Bitcoin can be considered halal as an investment vehicle when approached with the right intention and knowledge, while avoiding speculative behavior that resembles gambling.</p>
      `,
      views: 1245,
      likes: 87
    },
    'staking-pos': {
      title: 'Staking in Proof-of-Stake Cryptocurrencies',
      author: 'Mufti Faraz Adam',
      date: 'April 28, 2025',
      content: `
        <h2>Question</h2>
        <p>Is staking cryptocurrencies in Proof-of-Stake networks permissible in Islam?</p>
        
        <h2>Answer</h2>
        <p>Staking in Proof-of-Stake (PoS) cryptocurrencies can be considered permissible from an Islamic perspective under certain conditions:</p>
        
        <ol>
          <li><strong>Partnership Structure:</strong> Staking represents a form of partnership where validators contribute to network security and consensus in exchange for rewards. This is similar to the Islamic concept of Musharakah (partnership).</li>
          <li><strong>Risk-Sharing:</strong> Stakers share in both the profits and risks of the network, which aligns with Islamic finance principles.</li>
          <li><strong>Productive Activity:</strong> The rewards come from providing a valuable service (validation and security) rather than from interest.</li>
        </ol>
        
        <p>Unlike interest-based returns, staking rewards are not predetermined or guaranteed. They depend on network participation, validator performance, and other variables.</p>
        
        <h2>Considerations</h2>
        <p>Muslims should be aware of:</p>
        <ul>
          <li>The underlying cryptocurrency should itself be compliant with Shariah principles</li>
          <li>Staking pools that operate on interest-based models should be avoided</li>
          <li>Lock-up periods and slashing risks should be understood before staking</li>
          <li>Some scholars may have differing opinions on specific implementations</li>
        </ul>
        
        <p>In conclusion, staking in PoS cryptocurrencies is generally permissible as it represents a form of partnership rather than interest-based returns, provided the underlying cryptocurrency and staking mechanism are Shariah-compliant.</p>
      `,
      views: 982,
      likes: 65
    }
  };
  
  const fatwa = fatwaData[slug] || {
    title: 'Fatwa Not Found',
    author: 'Unknown',
    date: 'N/A',
    content: '<p>The requested fatwa could not be found.</p>',
    views: 0,
    likes: 0
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={() => navigate('/fatwa')}
        className="flex items-center text-sm text-[#00a651] mb-6"
      >
        <ArrowLeft size={16} className="mr-1" /> Back to Fatwa Centre
      </button>
      
      <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">{fatwa.title}</h1>
        
        <div className="flex flex-wrap items-center text-sm text-gray-500 mb-6 gap-4">
          <div className="flex items-center">
            <User size={16} className="mr-1" />
            <span>{fatwa.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>{fatwa.date}</span>
          </div>
          <div className="flex items-center">
            <ThumbsUp size={16} className="mr-1" />
            <span>{fatwa.likes} likes</span>
          </div>
        </div>
        
        <div 
          className="prose prose-lg max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: fatwa.content }}
        />
        
        <div className="border-t border-[var(--border-color)] mt-8 pt-6 flex flex-wrap justify-between items-center">
          <div className="flex space-x-4">
            <button className="flex items-center text-gray-500 hover:text-[#00a651]">
              <ThumbsUp size={18} className="mr-2" />
              <span>Like</span>
            </button>
            <button className="flex items-center text-gray-500 hover:text-[#00a651]">
              <Share2 size={18} className="mr-2" />
              <span>Share</span>
            </button>
            <button className="flex items-center text-gray-500 hover:text-[#00a651]">
              <Bookmark size={18} className="mr-2" />
              <span>Save</span>
            </button>
          </div>
          
          <div className="mt-4 sm:mt-0">
            <button 
              onClick={() => navigate('/fatwa')}
              className="px-4 py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
            >
              Browse More Fatwas
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)]">
        <h2 className="text-xl font-semibold mb-4">Related Fatwas</h2>
        
        <div className="space-y-4">
          <div 
            className="p-4 border border-[var(--border-color)] rounded-lg hover:border-[#00a651] cursor-pointer transition-colors"
            onClick={() => navigate('/fatwa/bitcoin-investment')}
          >
            <h3 className="font-medium">Bitcoin as an Investment</h3>
            <p className="text-sm text-gray-600 mt-1">Bitcoin is permissible as an investment vehicle as long as it's not used for speculation or gambling purposes.</p>
          </div>
          
          <div 
            className="p-4 border border-[var(--border-color)] rounded-lg hover:border-[#00a651] cursor-pointer transition-colors"
            onClick={() => navigate('/fatwa/staking-pos')}
          >
            <h3 className="font-medium">Staking in Proof-of-Stake Cryptocurrencies</h3>
            <p className="text-sm text-gray-600 mt-1">Staking in PoS cryptocurrencies is generally permissible as it represents a form of partnership rather than interest.</p>
          </div>
          
          <div 
            className="p-4 border border-[var(--border-color)] rounded-lg hover:border-[#00a651] cursor-pointer transition-colors"
            onClick={() => navigate('/fatwa')}
          >
            <h3 className="font-medium">NFTs and Digital Ownership in Islam</h3>
            <p className="text-sm text-gray-600 mt-1">Exploring the permissibility of Non-Fungible Tokens (NFTs) from an Islamic perspective.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FatwaDetailPage;