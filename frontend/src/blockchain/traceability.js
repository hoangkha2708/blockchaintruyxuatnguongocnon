import { ethers } from "ethers";
import Traceability from "./abis/Traceability.json";

const CONTRACT_ADDRESS = "0xc5ca7d5d0839c80DC2b1Bf7997f80cc952bEa465";


// =======================================
// GET SIGNER
// =======================================
async function getSigner() {
  if (!window.ethereum) {
    throw new Error("Chưa cài MetaMask");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  // Cronos testnet
  await window.ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x152" }],
  });

  const provider = new ethers.BrowserProvider(window.ethereum);
  return await provider.getSigner();
}



// =======================================
// ADD TRACE (WRITE)
// ✅ FIX: truyền đủ 4 tham số
// =======================================
export async function addTrace(
  productId,
  hash,
  location = "Factory",
  note = "Product created"
) {
  try {
    const signer = await getSigner();

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      Traceability.abi,
      signer
    );

    // 🔥 truyền đúng theo contract
    const tx = await contract.addTrace(
      productId,
      location,
      note,
      hash
    );

    const receipt = await tx.wait();

    return receipt.hash; // txHash
  } catch (err) {
    console.error("addTrace error:", err);

    if (err.code === 4001) {
      alert("❌ Bạn đã từ chối giao dịch");
    } else {
      alert("❌ Lỗi khi ghi blockchain");
    }

    throw err;
  }
}



// =======================================
// GET TRACE (READ)
// ✅ FIX: map đúng struct
// =======================================
export async function getTrace(productId) {
  try {
    if (!window.ethereum) return [];

    const provider = new ethers.BrowserProvider(window.ethereum);

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      Traceability.abi,
      provider
    );

    const result = await contract.getTrace(productId);

    if (!result || result.length === 0) return [];

    // 🔥 map đúng field của struct
    return result.map((t) => ({
      timestamp: Number(t.timestamp),
      actor: t.actor,
      location: t.location,
      note: t.note,
      hash: t.hash,
    }));
  } catch (err) {
    console.error("getTrace error:", err);
    return [];
  }
}
