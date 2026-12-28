// Bağış bağlantısı (PayPal). Tek yer burası: ana menüdeki "Destek ol" düğmesi de kampüsteki panolar da bunu açar.
// Boşken ikisi de görünmez. Oyunda ödeme bilgisi istenmez, her şey açılan sayfada olur.
const PAYPAL='';
// Bağlantı boşken denemek için, yalnız geliştirme sunucusunda: ?dev&destek=https://example.com
const dene=import.meta.env?.DEV&&new URLSearchParams(globalThis.location?.search||'').get('destek');
export const DESTEK=dene||PAYPAL;
/** Yeni sekmede açar; tarayıcı engellerse false (oyun koluyla basılınca olur) */
export function destekAc(){const y=window.open(DESTEK,'_blank');if(y)y.opener=null;return!!y}
