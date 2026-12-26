
interface Student {
    id:number;
    name: string;
    course: string
}

export default function StudentDetails(){
    const students: Student[]=[
        {id:1,name:"Abhishek",course:"Full Stack"},
        {id:2,name:"Savita",course:"DevOps"},
        {id:3,name:"Ishaan",course:"Cloud Computing"},
    ]

    return (
        <div className="mt-5 rounded-xl border p-5">
            <h2 className="mb-4 text-xl font-bold">Student Details</h2>
            {
                students.map(student=>(
                    <div key={student.id} className="border-d p-3">
                        {student.id} - {student.name} - {student.course}
                    </div>
                ))
            }
        </div>
    )
}
