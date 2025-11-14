import { useWallet } from "@solana/wallet-adapter-react";
import { useState, useEffect } from 'react';

// Type definitions for Helius DAS API response





export default function NftDisplay() {
    const { publicKey } = useWallet();
    const [nfts, setNfts] = useState<[]>([]);
    const [loadingNfts, setLoadingNfts] = useState<boolean>(false);

    // Load NFTs when wallet connects
    useEffect(() => {
        async function loadNFTs() {
            if (!publicKey) {
                setNfts([]);
                return;
            }

            setLoadingNfts(true);
            try {
                const response = await fetch(
                    `https://devnet.helius-rpc.com/?api-key=a2d0cfd1-c261-4063-8549-0df94bbf1a35`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            jsonrpc: '2.0',
                            id: 'nft-fetch',
                            method: 'getAssetsByOwner',
                            params: {
                                ownerAddress: publicKey.toString(),
                                page: 1,
                                limit: 1000
                            },
                        }),
                    }
                );
                console.log(response);
                console.log(typeof(response))
                
                const data = await response.json();
                console.log(data);
                
                if (data.result && data.result.items) {
                    // Filter for NFTs only (not fungible tokens)
                    const nftItems = data.result.items.filter(
                        (item: any) => item.interface === 'V1_NFT' || 
                               item.interface === 'ProgrammableNFT' ||
                               !item.interface
                    );
                    setNfts(nftItems);
                } else {
                    setNfts([]);
                }
            } catch (error) {
                console.error("Failed to load NFTs:", error);
                setNfts([]);
            } finally {
                setLoadingNfts(false);
            }
        }

        loadNFTs();
    }, [publicKey]);

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        const target = e.target as HTMLImageElement;
        target.style.display = 'none';
        if (target.parentElement) {
            target.parentElement.innerHTML = '<div class="flex items-center justify-center h-full text-gray-400 text-4xl">🖼️</div>';
        }
    };

    return (
        <div className="bg-white rounded-lg p-8 shadow-sm border">
            <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🖼️</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your NFT Collection</h2>
                <p className="text-gray-600">
                    {loadingNfts ? 'Loading your NFTs...' : `${nfts.length} NFT${ 's'} found`}
                </p>
            </div>

            {!publicKey ? (
                <div className="text-center py-12 bg-red-50 rounded-lg border-2 border-red-200">
                    <p className="text-red-700 text-lg">⚠️ Please connect your wallet to view NFTs</p>
                </div>
            ) : loadingNfts ? (
                <div className="flex items-center justify-center py-12">
                    <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : nfts.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg mb-2">No NFTs found in this wallet</p>
                    <p className="text-gray-400 text-sm">Your devnet NFTs will appear here</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {nfts.map((nft: any) => (
                        <div 
                            key={nft.id} 
                            className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            <div className="aspect-square bg-gray-100 relative">
                                {nft.content?.links?.image || nft.content?.files?.[0]?.uri ? (
                                    <img 
                                        src={nft.content?.links?.image || nft.content?.files?.[0]?.uri} 
                                        alt={nft.content?.metadata?.name || 'NFT'} 
                                        className="w-full h-full object-cover"
                                        onError={handleImageError}
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 text-4xl">
                                        🖼️
                                    </div>
                                )}
                            </div>
                            <div className="p-3">
                                <p className="font-semibold text-gray-900 truncate">
                                    {nft.content?.metadata?.name || 'Unnamed NFT'}
                                </p>
                                {nft.content?.metadata?.symbol && (
                                    <p className="text-sm text-gray-500 truncate">
                                        {nft.content.metadata.symbol}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}