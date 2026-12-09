
export async function loadAI() {
  throw new Error(
    'Yerel yapay zekâ şu anda yalnızca web sürümünde destekleniyor.'
  );
}

export async function askAI(_prompt: string) {
  throw new Error(
    'OnurAI yerel modeli Safari web sürümünde çalıştırabilir.'
  );
}
