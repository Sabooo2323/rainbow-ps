let t = 0;
 
function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
}
 
function organism(x, y) {
  let k = 5 * cos(x / 14) * cos(y / 30);
  let e = y / 8 - 13;
  let d = pow(mag(k, e), 2) / 59 + 4;
  let angleTerm = atan2(k, e);
  let q = 60 - 3 * sin(angleTerm * e);
  let wave = k * (3 + 4 / d * sin(d * d - t * 2));
  let c = d / 2 + e / 99 - t / 18;
  let xCoord = (q + wave) * sin(c) + width / 2;
  let yCoord = (q + d * 9) * cos(c) + height / 2;
 
  // Pastel rainbow: hue drifts with time + position
  // angle around the ring drives hue, time makes it rotate
  let angle = atan2(yCoord - height / 2, xCoord - width / 2);
  let hue = (degrees(angle) + 180 + t * 8 + d * 15) % 360;
 
  // Pastel = high lightness, moderate saturation in HSB terms:
  // saturation 40–60, brightness 88–100
  let sat = 45 + 15 * sin(t * 0.5 + d);
  let bri = 92 + 8  * cos(t * 0.3 + k);
  let alpha = 160 + 70 * sin(t + d * 0.5);
 
  colorMode(HSB, 360, 100, 100, 255);
  stroke(hue, sat, bri, alpha);
  point(xCoord, yCoord);
}
 
function draw() {
  colorMode(RGB, 255);
  background(9, 9, 14, 35);
 
  t += PI / 10;
 
  for (let i = 0; i < 15000; i++) {
    let x = i % 100;
    let y = i / 43;
    organism(x, y);
  }
}
 
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
 
