import { encryptionService } from '@/services/encryptionService';

export function useEncryption() {
  const initKeys = () => encryptionService.generateKeyPair();
  const getPublicKey = () => encryptionService.getPublicKey();
  const encrypt = (msg: string, recipientKey: string) =>
    encryptionService.encryptMessage(msg, recipientKey);
  const decrypt = (encrypted: string, senderKey: string) =>
    encryptionService.decryptMessage(encrypted, senderKey);

  return { initKeys, getPublicKey, encrypt, decrypt };
}
