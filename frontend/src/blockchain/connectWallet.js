import { ethers } from "ethers";

export async function connectWallet() {
  if (!window.ethereum) {
    alert("❌ Chưa cài MetaMask");
    return null;
  }

  await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  await window.ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x152" }], // Cronos Testnet
  });

  const provider = new ethers.BrowserProvider(window.ethereum);
  return await provider.getSigner();
}
