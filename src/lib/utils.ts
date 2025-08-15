import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



import crypto from 'crypto-js';


export class Utils {

  static encryptData = (value: any, secretKey: any) => {

    const encryptedValue = crypto.AES.encrypt(value, secretKey).toString();


    console.log(`ENCRYPTED VALUE : ${encryptedValue}`);
    return encryptedValue;

  }


  static decryptData = (value: any, secretKey: any) => {

    const bytes = crypto.AES.decrypt(value, secretKey);
    const decryptedValue = bytes.toString(crypto.enc.Utf8);

    return decryptedValue;

  }




}