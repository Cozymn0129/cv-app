const Experience = ({ experiences, setExperiences }) => {
  const handleChange = (index, e) => {
    const newExp = [...experiences];
    newExp[index][e.target.name] = e.target.value;
    setExperiences(newExp);
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      { company: '', position: '', responsibilities: '', from: '', to: '' },
    ]);
  };

  return (
    <div className="experience">
      {experiences.map((exp, index) => (
        <div key={index}>
          <input type="text" name="company" placeholder="Company" value={exp.company} onChange={(e) => handleChange(index, e)} />
          <input type="text" name="position" placeholder="Position" value={exp.position} onChange={(e) => handleChange(index, e)} />
          <input type="text" name="responsibilities" placeholder="Responsibilities" value={exp.responsibilities} onChange={(e) => handleChange(index, e)} />
          <input type="date" name="from" placeholder="From" value={exp.from} onChange={(e) => handleChange(index, e)} />
          <input type="date" name="to" placeholder="To" value={exp.to} onChange={(e) => handleChange(index, e)} />
        </div>
      ))}
      <button onClick={addExperience}>＋ Add</button>
    </div>
  );
};

export default Experience;
