import { useState } from 'react';
import { jsPDF } from 'jspdf';
import Education from './components/Education';
import Experience from './components/Experience';
import GeneralInfo from './components/GeneralInfo';
import './App.css';

function App() {
    const [generalInfo, setGeneralInfo] = useState({
        name: '',
        email: '',
        phone: '',
    });

    const [education, setEducation] = useState([
        { school: '', title: '', date: '' },
    ]);

    const [experiences, setExperiences] = useState([
        { company: '', position: '', responsibilities: '', from: '', to: '' },
    ]);

    // create PDF
    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // title
        doc.setFontSize(22);
        doc.text('My CV', 20, 20);

        // General Info
        doc.setFontSize(14);
        doc.text('General Information', 20, 40);
        doc.setFontSize(12);
        doc.text(`Name: ${generalInfo.name}`, 20, 50);
        doc.text(`Email: ${generalInfo.email}`, 20, 60);
        doc.text(`Phone: ${generalInfo.phone}`, 20, 70);

        // Education
        doc.setFontSize(14);
        doc.text('Education', 20, 90);
        doc.setFontSize(12);
        let y = 100;
        education.forEach((edu) => {
            doc.text(`School: ${edu.school}`, 20, y);
            doc.text(`Title: ${edu.title}`, 20, y + 10);
            doc.text(`Date: ${edu.date}`, 20, y + 20);
            y += 30;
        });

        // Experience
        doc.setFontSize(14);
        doc.text('Experience', 20, y);
        y += 10;
        doc.setFontSize(12);
        experiences.forEach((exp) => {
            doc.text(`Company: ${exp.company}`, 20, y);
            doc.text(`Position: ${exp.position}`, 20, y + 10);
            doc.text(`Responsibilities: ${exp.responsibilities}`, 20, y + 20);
            doc.text(`From: ${exp.from} To: ${exp.to}`, 20, y + 30);
            y += 40;
        });

        // download
        doc.save('my_cv.pdf');
    };

    return (
        <div className="app-container">
            <div className="form-section">
                <h1>CV Builder</h1>

                <h2>General Information</h2>
                <GeneralInfo info={generalInfo} setInfo={setGeneralInfo} />

                <h2>Education</h2>
                <Education education={education} setEducation={setEducation} />

                <h2>Experience</h2>
                <Experience experiences={experiences} setExperiences={setExperiences} />
            </div>

            <div className="preview-section">
                <h1>Preview</h1>
                <div className="preview-block">
                    <h2>{generalInfo.name}</h2>
                    <p>{generalInfo.email}</p>
                    <p>{generalInfo.phone}</p>

                    <h3>Education</h3>
                    {education.map((edu, i) => (
                        <div key={i}>
                            <p><strong>{edu.school}</strong> — {edu.title} {edu.date}</p>
                        </div>
                    ))}

                    <h3>Experience</h3>
                    {experiences.map((exp, i) => (
                        <div key={i}>
                            <p><strong>{exp.company}</strong> — {exp.position}</p>
                            <p>{exp.responsibilities}</p>
                            <p>{exp.from} → {exp.to}</p>
                        </div>
                    ))}
                </div>
                <button onClick={handleDownloadPDF}>DownLoad as PDF</button>
            </div>
        </div>
    );
}

export default App;
