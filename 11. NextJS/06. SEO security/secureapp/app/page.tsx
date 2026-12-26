"use client"

import dynamic from "next/dynamic";
import { useState } from "react";

const StudentDetails = dynamic(
  ()=> import('./components/StudentDetails'),
  {
    loading: ()=><p>Loading Student Details</p>
  }
)
const PerformamceChart = dynamic(
  ()=> import('./components/PerformanceChart'),
  {
    loading: ()=><p>Loading Performance Chart</p>
  }
)
export default function Home() {
  
  const [showStudents,setShowStudents]=useState<boolean>(false);
  const [showChart,setShowChart]=useState<boolean>(false);
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-4 text-3xl font-bold">
            Student Details
        </h1>
        <p className="mb-6 text-gray-600">
          Lazy Loading Demo
        </p>

        <button onClick={()=>setShowStudents(true)}
          className="mr-3 rounded-xl bg-blue-600 px-5 py-3 text-white">
          Load Student Details
        </button>
        <button onClick={()=>setShowChart(true)}
          className="mr-3 rounded-xl bg-blue-600 px-5 py-3 text-white">
          Load Performance Chart
        </button>

        {showStudents && <StudentDetails />}
        {showChart && <PerformamceChart />}
      </div>
    </div>
  );
}
