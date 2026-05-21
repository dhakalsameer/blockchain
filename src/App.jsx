import { useState } from "react";
import { Buffer } from "buffer";
import * as bip39 from "bip39";
import { ethers } from "ethers";

window.Buffer = Buffer;

function App() {
  const [mnemonic, setMnemonic] = useState("");
  const [wallets, setWallets] = useState([]);

  const provider = new ethers.JsonRpcProvider(
    "https://eth-mainnet.g.alchemy.com/v2/fPswn9C_suk0h3wVh1uOl",
  );

  // Generate seed phrase
  const generateMnemonic = () => {
    const phrase = bip39.generateMnemonic();
    setMnemonic(phrase);
    setWallets([]);
  };

  // Add wallet
  const addWallet = async () => {
    if (!mnemonic) return;

    const index = wallets.length;

    const wallet = ethers.HDNodeWallet.fromPhrase(
      mnemonic,
      "",
      `m/44'/60'/0'/0/${index}`,
    );

    const balance = await provider.getBalance(wallet.address);

    const newWallet = {
      id: wallets.length,
      address: wallet.address,
      privateKey: wallet.privateKey,
      balance: ethers.formatEther(balance),
    };

    setWallets([...wallets, newWallet]);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Simple HD Wallet</h1>

      <div className="bg-gray-900 p-6 rounded-xl mb-6">
        <button
          onClick={generateMnemonic}
          className="bg-blue-600 px-5 py-2 rounded-lg"
        >
          Generate Seed Phrase
        </button>

        <textarea
          value={mnemonic}
          readOnly
          rows={3}
          className="w-full mt-4 p-3 bg-gray-800 rounded-lg"
        />

        {mnemonic && (
          <button
            onClick={addWallet}
            className="mt-4 bg-green-600 px-5 py-2 rounded-lg"
          >
            Add Wallet
          </button>
        )}
      </div>

      {/* Wallets Section */}
      <div className="flex flex-wrap gap-4 justify-center">
        {wallets.map((wallet, i) => (
          <div
            key={i}
            className="w-full sm:w-[48%] lg:w-[30%] bg-gray-900 p-4 rounded-xl shadow-lg"
          >
            <h2 className="text-xl font-bold mb-2">Wallet {wallet.id}</h2>

            <p className="text-sm break-all">
              <b>Address:</b>
              <br />
              {wallet.address}
            </p>

            <p className="text-sm break-all mt-2">
              <b>Private Key:</b>
              <br />
              {wallet.privateKey}
            </p>

            <p className="mt-2">
              <b>Balance:</b> {wallet.balance} ETH
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
