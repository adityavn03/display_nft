"use client"
import {ConnectionProvider,WalletProvider} from "@solana/wallet-adapter-react";
import {WalletModalProvider,WalletMultiButton,} from "@solana/wallet-adapter-react-ui";
import {PhantomWalletAdapter} from "@solana/wallet-adapter-wallets";
import NftDisplay from "../dnft_display/page";
import "@solana/wallet-adapter-react-ui/styles.css"
const wallet=[new PhantomWalletAdapter()]

export default function Wallethandler(){


    return(
        <div>
            <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
               <WalletProvider wallets={wallet} autoConnect>
                  <WalletModalProvider>
                     <WalletMultiButton/>
                     <NftDisplay/>

                  </WalletModalProvider>

               </WalletProvider>

            </ConnectionProvider>
        </div>
    )
}