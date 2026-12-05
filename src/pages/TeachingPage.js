import React from 'react';
import Wide from '../components/Wide';

const testimonials = [
    {
        group: 'Parents',
        quotes: [
            {
                name: 'Vera',
                text: `When I say that I feel extremely honored to recommend Rishi as a piano teacher, I mean every word. Anyone, regardless of age or level of experience, would be incredibly fortunate to have him as a teacher and mentor.

My daughter and I first met Rishi when he filled in for her regular piano teacher one day. After that lesson, we immediately switched to him and continued studying with him for several years until he was relocated to London. Without a doubt, Rishi is the finest piano teacher we have ever had the privilege of knowing. We feel incredibly grateful for having crossed paths with him—not only as an extraordinary musician but also as an exceptional human being.

Rishi’s mastery of musical expression through the piano is nothing short of impeccable and magical. Anyone who has attended his concerts would understand just how captivating, moving, and soul-stirring his interpretations can be. Equally remarkable is his patience, dedication, and genuine commitment to nurturing young musicians. Through his thoughtful guidance, he gave my daughter a strong technical foundation, deepened her understanding and appreciation of music, and, most importantly, helped her develop a genuine and lasting love for it.

But beyond his remarkable musical talent and teaching abilities, what makes Rishi truly special is his heart of gold. The authenticity, kindness, and thoughtfulness with which he approaches music, relationships, and life itself have left a lasting impression on my daughter. His influence extends far beyond the piano, shaping not only her musical journey but also the way she sees and appreciates the world around her.

We are profoundly appreciative of having had someone like Rishi as a teacher and role model. I recommend him wholeheartedly to anyone seeking not only an accomplished and professional piano instructor but also a dedicated mentor who genuinely cares about his students and brings his very best to every lesson. Anyone fortunate enough to learn from him will gain so much more than musical skills.`
            },
            {
                name: 'Yong',
                text: `Rishi taught piano to my two kids here in NYC for years. To this day, we still wish he would come back to NY to teach.

Not only is Rishi an exceptional piano teacher, he is an inspiration and really gets to know the students, and families, on a personal level. His teaching style naturally, somehow, connected all his private students so they could learn from each other. It felt so close and intimate; we just really miss all that.`
            }
        ]
    },
    {
        group: 'Students',
        quotes: [
            {
                name: 'Laia',
                text: `I had the pleasure of learning from Rishi for several years. He completely changed the course of my music education. Beyond being a fantastic musician, he adapted to my needs as a student in order to let me grow. He also knew exactly when to challenge me. His passion as a teacher is amazing to experience, and I would recommend him every single time.`
            },
            {
                name: 'Stephen',
                text: `Rishi is an incredible pianist with an insightful musical approach. Coupled with real critical thinking and a superb technical faculty, he possess a truly thoughtful sensitivity to the needs of the student, which makes him a great teacher - from ironing out those tricky technical passages within pieces to helping you discover and grasp big picture musical phrases you didn’t even know were there. I would highly recommend Rishi as a piano tutor.`
            }
        ]
    },
    {
        group: 'Colleagues',
        quotes: [
            {
                name: 'Kelsey Ma',
                text: `I've had the pleasure of knowing and teaching alongside Rishi, and I can confidently say that he is a talented, thoughtful, and deeply caring teacher. He has a remarkable ability to share the joy of music in a way that both inspires and motivates, and I've seen firsthand how his students grow not only as musicians, but as individuals. There are many piano teachers out there—but Rishi is truly a special one.`
            },
            {
                name: 'Sophiko Simsive',
                text: `Having known Rishi Mirchandani for 8 years, I can attest that he is an experienced, knowledgeable, and effective teacher. He has wide experience as a performer and is well-liked among his peers in the musical community. He cares deeply about his students and gives them the kindest support and guidance. Lucky whoever gets to study with him!`
            }
        ]
    }
];

function Teaching() {
    return (
        <div className="Section Teaching">
            <div className="teaching-intro">
                <p>
                    My approach to teaching is centred on helping each student become an
                    active, curious, and independent musician. Lessons are shaped around
                    the individual: their interests, strengths, and goals. Through
                    thoughtful questions, exploration, and practical work at the piano,
                    I aim to develop not only technique and musical understanding, but
                    the confidence to approach new music independently.
                </p>
                <p>
                    I teach students of all ages and levels, from those discovering the
                    piano for the first time to advanced pianists preparing for
                    performances, auditions, and examinations. I am on the piano faculty
                    at Charterhouse School, and have previously taught at the Mannes
                    School of Music and worked as a Teaching Artist for Midori &amp; Friends.
                </p>
                <p>
                    For private lesson enquiries, please <a href="/contact">get in touch</a>.
                </p>
            </div>

            <div className="teaching-testimonials">
                <h2>Testimonials</h2>
                {testimonials.map((section) => (
                    <section className="testimonial-group" key={section.group}>
                        <h3>{section.group}</h3>
                        <div className="testimonial-list">
                            {section.quotes.map((quote) => (
                                <blockquote className="testimonial" key={quote.name}>
                                    {quote.text.split('\\n\\n').map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                    <footer>{quote.name}</footer>
                                </blockquote>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}

function TeachingPage() {
    return (
        <div className="TeachingPage">
            <Wide src="/rm_blue2.png" title="Teaching" offset={30} credit="Photo: Titilayo Ayangade" />
            <Teaching />
        </div>
    );
}

export default TeachingPage;
