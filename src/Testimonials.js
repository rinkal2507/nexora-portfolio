
import React, { useState, useEffect } from 'react';

function Testimonials() {

    const testimonials = [
        {
            name: "Rahul Sharma",
            role: "Business Owner",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            review: "The team delivered an amazing website for our business. The design was modern, professional and easy to use.",
            rating: "★★★★★"
        },
        {
            name: "Priya Patel",
            role: "Marketing Manager",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            review: "Working with this team was a great experience. They understood our requirements and delivered exactly what we needed.",
            rating: "★★★★★"
        },
        {
            name: "Amit Verma",
            role: "Startup Founder",
            image: "https://randomuser.me/api/portraits/men/46.jpg",
            review: "Excellent service and creative ideas. The final project exceeded our expectations. Highly recommended!",
            rating: "★★★★★"
        },
        {
            name: "Neha Singh",
            role: "Creative Director",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
            review: "The attention to detail and communication throughout the project were excellent. I am very happy with the results.",
            rating: "★★★★★"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Next testimonial
    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex + 1) % testimonials.length
        );
    };

    // Previous testimonial
    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex - 1 + testimonials.length) % testimonials.length
        );
    };

    // Automatic slider
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 4000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    const current = testimonials[currentIndex];

    return (
        <section className="testimonial-section">

            <div className="testimonial-heading">
                <span>CLIENT FEEDBACK</span>
                <h1>What Our Clients Say</h1>
                <p>
                    Discover what our clients think about working with us.
                </p>
            </div>

            <div className="testimonial-card">

                <div className="testimonial-rating">
                    {current.rating}
                </div>

                <p className="testimonial-review">
                    "{current.review}"
                </p>

                <div className="testimonial-user">
                    {/* <img src={current.image} alt={current.name} /> */}
                    <img
    src={current.image}
    alt={`${current.name} - Client profile`}
    loading="lazy"
    decoding="async"
    width="80"
    height="80"
/>

                    <div>
                        <h3>{current.name}</h3>
                        <span>{current.role}</span>
                    </div>
                </div>

                <div className="testimonial-controls">

                    <button onClick={prevSlide} aria-label="Previous testimonial">
                        &#8592;
                    </button>

                    <div className="testimonial-dots">
                        {testimonials.map((item, index) => (
                            <button
                                key={index}
                                className={currentIndex === index ? "active" : ""}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>

                    <button onClick={nextSlide} aria-label="Next testimonial">
                        &#8594;
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Testimonials;
