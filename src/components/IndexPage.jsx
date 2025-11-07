import { useState,useEffect } from "react";
export default function IndexPage () {
  const [suhu,setSuhu] = useState(0);
  const [kelembapan,setKelembapan] = useState(0);

  useEffect(()=>{
    const fetchData = async()=>{
      const data = await fetch("http://localhost:3000/api/all");
      const result = await data.json();

      setSuhu(result.suhu)
      setKelembapan(result.kelembapan)
    }
    fetchData();
    setInterval(fetchData,2000);
  },[])
  
  return (
   <>
      <h1 class="text-2xl font-bold mb-6">Monitoring Suhu & Kelembapan</h1>
      <div class="flex justify-around mb-6">
        <div class="bg-blue-100 p-4 rounded-lg w-40">
          <p class="text-gray-500">Suhu</p>
          <p id="temperature" class="text-3xl font-bold text-blue-600">{suhu} °C</p>
        </div>
        <div class="bg-green-100 p-4 rounded-lg w-40">
          <p class="text-gray-500">Kelembapan</p>
          <p id="humidity" class="text-3xl font-bold text-green-600">{kelembapan} %</p>
        </div>
      </div>
    </>
  );
}
