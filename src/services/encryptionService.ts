import nacl from 'tweetnacl';
import { encodeBase64, decodeBase64, encodeUTF8, decodeUTF8 } from 'tweetnacl-util';
import * as SecureStore from 'expo-secure-store';

const PRIVATE_KEY_STORAGE = 'vibelink_private_key';
const PUBLIC_KEY_STORAGE = 'vibelink_public_key';

export const encryptionService = {
  async generateKeyPair() {
    const keyPair = nacl.box.keyPair();
    const publicKeyB64 = encodeBase64(keyPair.publicKey);
    const privateKeyB64 = encodeBase64(keyPair.secretKey);

    await SecureStore.setItemAsync(PRIVATE_KEY_STORAGE, privateKeyB64);
    await SecureStore.setItemAsync(PUBLIC_KEY_STORAGE, publicKeyB64);

    return { publicKey: publicKeyB64, privateKey: privateKeyB64 };
  },

  async getPublicKey(): Promise<string | null> {
    return SecureStore.getItemAsync(PUBLIC_KEY_STORAGE);
  },

  async encryptMessage(message: string, recipientPublicKeyB64: string): Promise<string> {
    const privateKeyB64 = await SecureStore.getItemAsync(PRIVATE_KEY_STORAGE);
    if (!privateKeyB64) throw new Error('No private key found');

    const privateKey = decodeBase64(privateKeyB64);
    const recipientPublicKey = decodeBase64(recipientPublicKeyB64);
    const nonce = nacl.randomBytes(nacl.box.nonceLength);
    const messageUint8 = encodeUTF8(message);
    const encrypted = nacl.box(messageUint8, nonce, recipientPublicKey, privateKey);

    const combined = new Uint8Array(nonce.length + encrypted.length);
    combined.set(nonce);
    combined.set(encrypted, nonce.length);

    return encodeBase64(combined);
  },

  async decryptMessage(encryptedB64: string, senderPublicKeyB64: string): Promise<string> {
    const privateKeyB64 = await SecureStore.getItemAsync(PRIVATE_KEY_STORAGE);
    if (!privateKeyB64) throw new Error('No private key found');

    const privateKey = decodeBase64(privateKeyB64);
    const senderPublicKey = decodeBase64(senderPublicKeyB64);
    const combined = decodeBase64(encryptedB64);
    const nonce = combined.slice(0, nacl.box.nonceLength);
    const encrypted = combined.slice(nacl.box.nonceLength);
    const decrypted = nacl.box.open(encrypted, nonce, senderPublicKey, privateKey);

    if (!decrypted) throw new Error('Decryption failed');
    return decodeUTF8(decrypted);
  },
};
