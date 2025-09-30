import React from 'react';

interface EducationProps {
    education: {
        school: string;
        degree: string;
        period: string;
    }[];
}

const Education: React.FC<EducationProps> = ({ education }) => {
    return (
        <section>
            <h3>Học vấn</h3>
            {education.map((edu, index) => (
                <div key={index}>
                    <h4>{edu.school}</h4>
                    <p>{edu.degree}</p>
                    <p>{edu.period}</p>
                </div>
            ))}
        </section>
    );
};

export default Education;