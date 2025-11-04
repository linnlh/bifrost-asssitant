"use client";

import {
  RainbowKitProvider,
  getDefaultWallets,
  getDefaultConfig,
} from "@rainbow-me/rainbowkit";
import { trustWallet, ledgerWallet } from "@rainbow-me/rainbowkit/wallets";
import { RainbowKitSiweNextAuthProvider} from '@rainbow-me/rainbowkit-siwe-next-auth';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { publicActions } from 'viem';
import { WagmiProvider, http } from "wagmi";

import "@rainbow-me/rainbowkit/styles.css";
import { ThemeProvider } from "@/components/theme-provider";

const { wallets } = getDefaultWallets();

const paseoPassethub = {
  id: 420420422,
  name: "Paseo Passethub",
  network: "paseo-passethub",
  nativeCurrency: {
    name: "PAS",
    symbol: "PAS",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://testnet-passet-hub-eth-rpc.polkadot.io"],
    },
  },
  blockExplorers: {
    default: {
      name: "Blockscout",
      url: "https://blockscout-passet-hub.parity-testnet.parity.io",
    },
  },
} as const;

export const config = getDefaultConfig({
  appName: "Bifrost Assistant",
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || "",
  // wallets: [
  //   ...wallets,
  //   {
  //     groupName: "Other",
  //     wallets: [trustWallet, ledgerWallet],
  //   },
  // ],
  chains: [paseoPassethub],
  // transports: {
  //   [sepolia.id]: http(process.env.NEXT_PUBLIC_RPC_URL_SEPOLIA!),
  //   [baseSepolia.id]: http(process.env.NEXT_PUBLIC_RPC_URL_BASE_SEPOLIA!),
  //   [paseoPassethub.id]: http(process.env.NEXT_PUBLIC_RPC_URL_PASEO_PASSETHUB!),
  // },
  ssr: true, // Because it is Nextjs's App router, you need to declare ssr as true
});
export const publicClient = config.getClient().extend(publicActions);

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [session, setSession] = useState<{ address?: string } | null>(null);
  
  if (!mounted) return null;

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SessionProvider session={session as any} refetchInterval={0}> 
        <WagmiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <RainbowKitSiweNextAuthProvider>
              <RainbowKitProvider locale="en-US">
                {children}
              </RainbowKitProvider>
            </RainbowKitSiweNextAuthProvider>
          </QueryClientProvider>
        </WagmiProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}