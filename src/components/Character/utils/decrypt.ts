async function generateAESKey(password: string): Promise<CryptoKey> {
  const passwordBuffer = new TextEncoder().encode(password);
  const hashedPassword = await crypto.subtle.digest("SHA-256", passwordBuffer);
  return crypto.subtle.importKey(
    "raw",
    hashedPassword.slice(0, 32),
    { name: "AES-CBC" },
    false,
    ["encrypt", "decrypt"]
  );
}

export const decryptFile = async (
  url: string,
  password: string
): Promise<ArrayBuffer> => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Model request failed (${response.status})`);
  const encryptedData = await response.arrayBuffer();
  const iv = new Uint8Array(encryptedData.slice(0, 16));
  const data = encryptedData.slice(16);
  // Phones opening a local HTTP development server may lack SubtleCrypto.
  if (!globalThis.crypto?.subtle) {
    const [{ cbc }, { sha256 }] = await Promise.all([
      import("@noble/ciphers/aes.js"),
      import("@noble/hashes/sha2.js"),
    ]);
    const key = sha256(new TextEncoder().encode(password));
    return new Uint8Array(cbc(key, iv).decrypt(new Uint8Array(data))).buffer;
  }
  const key = await generateAESKey(password);
  return crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, data);
};
