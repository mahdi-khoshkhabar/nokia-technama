const FA = '۰۱۲۳۴۵۶۷۸۹';

export const toFa = (v: number | string): string =>
  String(v).replace(/\d/g, (d) => FA[+d]).replace(/\./g, '٫');

export const formatFa = (n: number, opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat('fa-IR', opts).format(n);
