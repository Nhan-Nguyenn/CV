import React from 'react';
import Header from './Header';
import Experience from './Experience';
import Education from './Education'; // Import component mới
import Skills from './Skills';       // Import component mới
import Contact from './Contact';     // Import component mới
import { cvData } from '../cvData';
import './App.scss';

const App: React.FC = () => {
    return (
        <div className="cv-container">
            <Header name={cvData.name} title={cvData.title} />
            <Contact contact={cvData.contact} /> {/* Thêm component Contact */}
            <section>
                <h3>Tóm tắt</h3>
                <p>{cvData.summary}</p>
            </section>
            <Experience experience={cvData.experience} />
            <Education education={cvData.education} /> {/* Thêm component Education */}
            <Skills skills={cvData.skills} />         {/* Thêm component Skills */}
        </div>
    );
};

export default App;