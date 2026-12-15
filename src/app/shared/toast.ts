import { Toasty } from '@triniwiz/nativescript-toasty';

export function mostrarToast(text: string): void {
  new Toasty({ text }).show();
}
