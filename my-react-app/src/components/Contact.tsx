import React from 'react';

interface ContactProps {
    contact: {
        email: string;
        phone: string;
        linkedin: string;
    };
}

const Contact: React.FC<ContactProps> = ({ contact }) => {
    return (
        <section>
            <h3>Liên hệ</h3>
            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>
            <p>LinkedIn: {contact.linkedin}</p>
        </section>
    );
};

export default Contact;