
import React, { useState } from 'react';

function FAQ() {

    const questions = [
        {
            question: "What services do you provide?",
            answer: "We offer website design and development, UI/UX design, e-commerce solutions, web applications, branding, SEO, and digital marketing. Our goal is to create attractive, user-friendly, and effective digital solutions that help businesses grow online."
        },
        {
            question: "How long does it take to complete a project?",
            answer: "Project completion time depends on its complexity and requirements. A simple website may take 1–2 weeks, while medium-sized projects may require 3–5 weeks. Larger projects with advanced features can take 6–12 weeks or more. We always discuss the project scope and provide an estimated timeline before starting development."        
        },
        {
            question: "Can I request changes to my project?",
            answer: "Yes, absolutely! We encourage clients to share their feedback and request changes throughout the development process. You can suggest modifications to the design, content, layout, or functionality to ensure the final product meets your expectations. We review every request carefully and make the necessary adjustments while keeping the project timeline and quality in mind. Minor revisions are generally included in our development process, while major changes may require additional time and cost."
        },    
        {
            question: "Do you provide website maintenance?",
            answer: "Yes! We provide ongoing website maintenance and technical support to keep your website secure, updated, and running smoothly. Our maintenance services include bug fixes, security updates, performance optimization, content updates, regular backups, and technical assistance. We ensure your website stays reliable and continues to deliver a smooth experience for your visitors."
        },
        {
            question: "How can I contact your team?",
            answer: "You can contact our team through the Contact Us form available on our website. Simply submit your name, email address, and message, and our team will get back to you as soon as possible. You can also reach us through our official email address or social media platforms for any questions, project enquiries, or support requests. We are always happy to discuss your ideas and help you find the right solutions for your business."
        },
        {
            question: "Do you work with small businesses?",
            answer: "Absolutely! We work with businesses of all sizes, including startups, small businesses, and established companies. We understand that every business has different goals and budgets, so we offer flexible and affordable digital solutions tailored to individual needs. Whether you need a professional portfolio website, business website, or complete digital branding, we are happy to help your business grow online."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };

    return (
        <section className="faq-section">

            <div className="faq-heading">
                <span>GOT QUESTIONS?</span>
                <h1>Frequently Asked Questions</h1>
                <p>
                    Find answers to some of the most common questions.
                </p>
            </div>

            <div className="faq-container">

                {questions.map((item, index) => (

                    <div className="faq-item" key={index}>

                        <div
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            <h3>{item.question}</h3>

                            <span>
                                {activeIndex === index ? "−" : "+"}
                            </span>
                        </div>

                        {activeIndex === index && (
                            <div className="faq-answer">
                                <p>{item.answer}</p>
                            </div>
                        )}

                    </div>

                ))}

            </div>

        </section>
    );
}

export default FAQ;
