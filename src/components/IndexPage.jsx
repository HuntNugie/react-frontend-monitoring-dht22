export default function IndexPage () {
  return (
   <>
      <h1 class="text-2xl font-bold mb-6">Monitoring Suhu & Kelembapan</h1>
      <div class="flex justify-around mb-6">
        <div class="bg-blue-100 p-4 rounded-lg w-40">
          <p class="text-gray-500">Suhu</p>
          <p id="temperature" class="text-3xl font-bold text-blue-600">-- °C</p>
        </div>
        <div class="bg-green-100 p-4 rounded-lg w-40">
          <p class="text-gray-500">Kelembapan</p>
          <p id="humidity" class="text-3xl font-bold text-green-600">-- %</p>
        </div>
      </div>
    </>
  );
}
