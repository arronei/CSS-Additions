// Makes a throwaway self-signed certificate for the HTTPS server in test-server.mjs, so that run-tests.mjs can load
// *.https.html tests over HTTPS, as web-platform-tests does, without OpenSSL or a key kept in the repository.
//
// The certificate is for web-platform.test and its subdomains, and is valid for a day. Chrome accepts it only because
// run-tests.mjs starts it with --ignore-certificate-errors; nothing else should trust it.
import { generateKeyPairSync, randomBytes, sign } from 'node:crypto';

// DER encoding, as little of it as an X.509 certificate needs.
function tlv(tag, ...parts) {
  const body = Buffer.concat(parts);
  let length;
  if (body.length < 0x80) length = Buffer.from([body.length]);
  else {
    const bytes = [];
    for (let n = body.length; n; n >>= 8) bytes.unshift(n & 0xff);
    length = Buffer.from([0x80 | bytes.length, ...bytes]);
  }
  return Buffer.concat([Buffer.from([tag]), length, body]);
}
const sequence = (...parts) => tlv(0x30, ...parts);
const integer = (bytes) => tlv(0x02, bytes[0] & 0x80 ? Buffer.concat([Buffer.from([0]), bytes]) : bytes);
const utf8 = (text) => tlv(0x0c, Buffer.from(text));
const time = (date) => tlv(0x17, Buffer.from(`${date.toISOString().slice(2, 19).replace(/[-T:]/g, '')}Z`));
function oid(dotted) {
  const [first, second, ...rest] = dotted.split('.').map(Number);
  const bytes = [40 * first + second];
  for (const value of rest) {
    const groups = [];
    for (let n = value; groups.unshift(n & 0x7f), (n >>= 7););
    bytes.push(...groups.map((group, i) => (i < groups.length - 1 ? group | 0x80 : group)));
  }
  return tlv(0x06, Buffer.from(bytes));
}

export function makeCertificate(host = 'web-platform.test') {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const algorithm = sequence(oid('1.2.840.10045.4.3.2')); // ecdsa-with-SHA256
  const name = sequence(tlv(0x31, sequence(oid('2.5.4.3'), utf8(host)))); // CN=host
  const now = Date.now();
  // A leading zero byte is invalid DER ("illegal padding"), so the first byte is 0x40 to 0x7f.
  const serial = randomBytes(8);
  serial[0] = (serial[0] & 0x3f) | 0x40;
  // subjectAltName: the host and every subdomain of it.
  const names = [host, `*.${host}`].map((dns) => tlv(0x82, Buffer.from(dns)));
  const extensions = tlv(0xa3, sequence(sequence(oid('2.5.29.17'), tlv(0x04, sequence(...names)))));
  const certificate = sequence(
    tlv(0xa0, integer(Buffer.from([2]))), // v3
    integer(serial),
    algorithm,
    name,
    sequence(time(new Date(now - 3_600_000)), time(new Date(now + 86_400_000))),
    name,
    publicKey.export({ type: 'spki', format: 'der' }),
    extensions,
  );
  const signature = sign('sha256', certificate, privateKey);
  const der = sequence(certificate, algorithm, tlv(0x03, Buffer.from([0]), signature));
  const lines = der.toString('base64').match(/.{1,64}/g).join('\n');
  return {
    key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
    cert: `-----BEGIN CERTIFICATE-----\n${lines}\n-----END CERTIFICATE-----\n`,
  };
}
