const Education = ({ education, setEducation }) => {
    const handleChange = (index, e) => {
        const newEdu = [...education];
        newEdu[index][e.target.name] = e.target.value;
        setEducation(newEdu);
    };

    const addEducation = () => {
        setEducation([...education, { school: '', title: '', date: '' }]);
    };

    return (
        <div className="education">
            {education.map((edu, index) => (
                <div key={index}>
                    <input type="text" name="school" placeholder="School" value={edu.school} onChange={(e) => handleChange(index, e)} />
                    <input type="text" name="title" placeholder="Title" value={edu.title} onChange={(e) => handleChange(index, e)} />
                    <input type="date" name="date" placeholder="Date" value={edu.date} onChange={(e) => handleChange(index, e)} />
                </div>
            ))}
            <button onClick={addEducation}>＋ Add</button>
        </div>
    );
};

export default Education;
