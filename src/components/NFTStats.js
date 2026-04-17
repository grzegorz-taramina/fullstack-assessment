import React, { useEffect, useState } from 'react';
import Api from '../api/Api';
import { PageHeader } from './PageHeader';

const NFTStats = () => {
  const [stats, setStats] = useState({ totalNFTs: 0, walletConnected: false });
  const [loading, setLoading] = useState(true);
  const [walletAddress, setWalletAddress] = useState(null);
  const [isMetamaskConnected, setIsMetamaskConnected] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await Api.http({
          url: '/transactions/nft-stats',
          method: 'GET'
        });
        console.log('[DEBUG_LOG] NFT stats response:', response);
        setStats(response);
      } catch (error) {
        console.error('Error fetching NFT stats:', error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 500); // just pretending here that calling the endpoint takes time so the loader is visible
      }
    };

    fetchStats();
  }, []);

  useEffect(() => {
    const checkWallet = async () => {
      if (stats.walletConnected && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setWalletAddress(accounts[0]);
            setIsMetamaskConnected(true);
          } else {
            setWalletAddress(null);
            setIsMetamaskConnected(false);
          }
        } catch (error) {
          console.error('Error checking wallet:', error);
        }
      }
    };

    checkWallet();

    if (window.ethereum) {
      const handleAccountsChanged = (accounts) => {
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          setIsMetamaskConnected(true);
        } else {
          setWalletAddress(null);
          setIsMetamaskConnected(false);
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        }
      };
    }
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          setIsMetamaskConnected(true);
        }
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('MetaMask is not installed. Please install it to connect your wallet.');
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setIsMetamaskConnected(false);
    // Clearing token from localStorage as part of "logging out/clearing state"
    localStorage.removeItem('token');
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  if (loading) {
    return (
      <main className="main">
        <PageHeader
          title="NFT STATISTICS"
          description="View your NFT performance and wallet connection status at a glance."
        />
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <PageHeader
        title="NFT STATISTICS"
        description="View your NFT performance and wallet connection status at a glance."
      />
      
      <div className="container mt-4">
        <div className="row">
          {/* Total NFTs Card */}
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm h-100" style={{ borderRadius: '15px', border: 'none' }}>
              <div className="card-body text-center p-5">
                <h5 className="card-title text-muted mb-3" style={{ fontWeight: '600' }}>Total NFTs</h5>
                <h2 className="card-text display-4" style={{ color: '#369eb2', fontWeight: 'bold' }}>{stats.totalNFTs}</h2>
                <p className="text-muted mt-2">NFTs minted in your account</p>
              </div>
            </div>
          </div>

          {/* Wallet Connection Status Card */}
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm h-100" style={{ borderRadius: '15px', border: 'none' }}>
              <div className="card-body text-center d-flex flex-column justify-content-center align-items-center p-5">
                <h5 className="card-title text-muted mb-3" style={{ fontWeight: '600' }}>Wallet Status</h5>
                <div className="mb-3">
                  {isMetamaskConnected ? (
                    <span className="badge bg-success p-2 px-4" style={{ fontSize: '1rem', borderRadius: '20px' }}>
                      Connected
                    </span>
                  ) : (
                    <span className="badge bg-danger p-2 px-4" style={{ fontSize: '1rem', borderRadius: '20px' }}>
                      Not Connected
                    </span>
                  )}
                </div>
                
                {isMetamaskConnected && walletAddress ? (
                  <div className="mt-2 text-center">
                    <p className="text-muted mb-3 font-monospace" style={{ fontSize: '1.1rem' }}>
                      {formatAddress(walletAddress)}
                    </p>
                    <button 
                      className="btn btn-outline-danger btn-sm" 
                      onClick={disconnectWallet}
                      style={{ borderRadius: '20px', padding: '5px 20px' }}
                    >
                      Disconnect
                    </button>
                  </div>
                ) : (
                  <button 
                    className="btn btn-primary mt-3 btn-custom" 
                    onClick={connectWallet}
                    style={{ backgroundColor: '#369eb2', borderColor: '#369eb2', borderRadius: '25px', padding: '10px 25px' }}
                  >
                    Connect Wallet
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NFTStats;
