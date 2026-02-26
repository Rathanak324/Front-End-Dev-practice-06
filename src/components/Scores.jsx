export function BatchScore ({ Course, Course_data }){

    return (
    <>
        <div class="scores">
            <h1>{Course}</h1>

            <table>
                <thead>
                <tr>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>Score</th>
                </tr>
                </thead>
                <tbody>
                    {Course_data.map((Courses, index) =>(
                        <tr key={index}>
                            <td>{Courses.firstName}</td>
                            <td>{Courses.lastName}</td>
                            <td className={Courses.score < 50 ? "warning" : ""}>{Courses.score}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="stats">
            <table className="stats-table">
                <thead className="stats-header">
                    <tr>
                        <th>Average</th>
                        <th>Min</th>
                        <th>Max</th>
                    </tr>
                </thead>
                <tbody className="stats-body">
                    <tr>
                        <td>{calculateAverage(Course_data)}</td>
                        <td>{Math.min(...Course_data.map(course => course.score))}</td>
                        <td>{Math.max(...Course_data.map(course => course.score))}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>
        
        
    </>
    )
}

function calculateAverage (Course_data) {
    const total = Course_data.reduce((sum, course) => sum + course.score, 0);
    return (total / Course_data.length).toFixed(2);
}
