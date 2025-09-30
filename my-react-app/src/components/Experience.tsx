import React from 'react';

interface ExperienceProps {
    experience: {
        company: string;
        role: string;
        period: string;
        description: string;
    }[];
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
    return (
        <section>
            {experience.map((job, index) => (
                <div key={index}>
                    <h4>{job.role} - {job.company}</h4>
                    <p>{job.period}</p>
                    <p>{job.description}</p>
                </div>
            ))}
        </section>
    );
};

export default Experience;