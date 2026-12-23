import Task from "../Task.jsx"

export default function SelectProject ({project}) {
    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-us', {
        year:"numeric",
        month:"short",
        day:"numeric"
    })
    return (
        <div className="w-140 mt-16">
            <header className="pb-4 mb-4 border-b-2 border-stone-300 ">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-stone-600 mb-2">
                        {project.title}
                        </h1>
                    <button className="text-stone-600 hover:txt-stone-950">Delete</button>
                </div>
                <p>{formattedDate}</p>
                <p>{project.description}</p>
            </header>
        </div>
    )
}