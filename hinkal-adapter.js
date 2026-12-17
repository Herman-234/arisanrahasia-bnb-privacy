// ArisanRahasia — adapter Hinkal (disiapkan, belum diaktifkan).
// Fakta terverifikasi 17 Des 2026 dari docs resmi hinkal.io:
// - SDK: @hinkal/common (browser + Node 18+), init: prepareEthersHinkal(signer, config)
// - BNB Chain chainId 56 = Live (mainnet). BNB testnet TIDAK tercantum live di docs.
// Aturan proyek: gratis, tanpa deposit/mainnet. Karena itu adapter ini
// SENGAJA menolak jalan di mainnet dan hanya aktif bila chain testnet
// resmi tersedia. Tidak ada alamat kontrak karangan di file ini.

export const HINKAL_BNB_MAINNET_CHAIN_ID = 56;

export async function initHinkal(signer, chainId) {
  if (chainId === HINKAL_BNB_MAINNET_CHAIN_ID) {
    throw new Error(
      "Mainnet dinonaktifkan: proyek ini gratis/testnet. " +
      "Aktifkan hanya dengan keputusan eksplisit pemilik + dana sendiri."
    );
  }
  // Jalur resmi saat testnet tersedia:
  // const { prepareEthersHinkal } = await import("@hinkal/common/providers/prepareEthersHinkal");
  // return prepareEthersHinkal(signer, { /* config sesuai docs resmi */ });
  throw new Error("BNB testnet Hinkal belum tercantum live di docs resmi (cek 17 Des 2026).");
}

// Pemetaan fitur ArisanRahasia -> flow resmi Hinkal:
// - Gaji masuk privat        : Public -> Private (deposit/shield)
// - Bayar penerima privat    : Private -> Private (transfer)
// - Auditor membuka nominal  : selective disclosure (kunci reveal client-side, sudah jalan)
// - Bukti "gaji >= X"        : selective disclosure terbatas (sudah jalan client-side)
