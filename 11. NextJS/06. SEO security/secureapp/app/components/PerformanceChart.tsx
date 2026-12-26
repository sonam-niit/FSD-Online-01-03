interface Subject {
    name: string;
    score: number;
}

export default function PerformamceChart() {
    const subjects: Subject[] = [
        { name: "Maths", score: 90 },
        { name: "Science", score: 80 },
        { name: "English", score: 70 },
        { name: "Computer", score: 95 }
    ]

    return (
        <div className="mt-5 rounded-xl border p-5">
            <h2 className="mb-4 text-xl font-bold">
                Performance Chart
            </h2>
            {
                subjects.map(subject => (
                    <div key={subject.name}>
                        <div className="flex justify-between">
                            <span>{subject.name}</span>
                            <span>{subject.score}</span>
                        </div>
                        <div className="h-4 rounded bg-gray-200"> 
                            <div className="h-4 rounded bg-blue-400"
                            style={{ width:`${subject.score}`}}></div>
                        </div>
                    </div>

                ))
            }
        </div>
    )
}