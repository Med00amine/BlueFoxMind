// Adds the standard length header ("Xing") to a variable-bitrate MP3 that lacks one, so that every
// browser knows its real length and a click on a sentence starts in the right place.
// The sound itself is not touched: the same audio frames follow the new header.
//   node scripts/mp3-length.mjs public/audio/file.mp3
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2];
const data = readFileSync(file);
const start = data.toString('latin1', 0, 3) === 'ID3'
  ? 10 + ((data[6] << 21) | (data[7] << 14) | (data[8] << 7) | data[9])
  : 0;

const KBPS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const HZ = [44100, 48000, 32000];
const frameSize = (at) => {
  const mpeg1Layer3 = data[at] === 0xff && (data[at + 1] & 0xfe) === 0xfa;
  if (!mpeg1Layer3) throw new Error(`Not an MPEG-1 Layer III frame at byte ${at}`);
  return Math.floor((144000 * KBPS[data[at + 2] >> 4]) / HZ[(data[at + 2] >> 2) & 3]) + ((data[at + 2] >> 1) & 1);
};

const offsets = [];
for (let at = start; at + 4 <= data.length; at += frameSize(at)) offsets.push(at);
const mono = data[start + 3] >> 6 === 3;
const tagAt = 4 + (mono ? 17 : 32);
if (['Xing', 'Info'].includes(data.toString('latin1', start + tagAt, start + tagAt + 4))) {
  console.log(`${file} already has a length header`);
  process.exit(0);
}

// An empty 64 kbps frame with the same sample rate and channels carries the header.
const head = Buffer.from([0xff, 0xfb, (5 << 4) | (data[start + 2] & 0x0c), data[start + 3]]);
const hz = HZ[(head[2] >> 2) & 3];
const frame = Buffer.alloc(Math.floor((144000 * 64) / hz));
head.copy(frame);
const total = frame.length + data.length - start;
frame.write('Xing', tagAt, 'latin1');
frame.writeUInt32BE(0b111, tagAt + 4); // number of frames, number of bytes and seek table are present
frame.writeUInt32BE(offsets.length, tagAt + 8);
frame.writeUInt32BE(total, tagAt + 12);
for (let i = 0; i < 100; i++) {
  const at = offsets[Math.floor((i / 100) * offsets.length)] - start + frame.length;
  frame[tagAt + 16 + i] = Math.min(255, Math.floor((256 * at) / total));
}

writeFileSync(file, Buffer.concat([data.subarray(0, start), frame, data.subarray(start)]));
console.log(`${file}: ${offsets.length} frames, ${((offsets.length * 1152) / hz).toFixed(2)} s`);
