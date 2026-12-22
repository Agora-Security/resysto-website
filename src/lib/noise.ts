// A number in [0, 1) that looks random but is the same for the same n, so a drawn background
// comes out identical on every build.
export const noise = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
